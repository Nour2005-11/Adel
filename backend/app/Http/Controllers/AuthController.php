<?php

namespace App\Http\Controllers;

use App\Http\Presenters\Present;
use App\Models\User;
use App\Services\Audit;
use App\Support\Api;
use App\Support\ApiException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Laravel\Sanctum\PersonalAccessToken;
use Symfony\Component\HttpFoundation\Cookie;

/**
 * Login / refresh / logout (FR-01, FR-02, FR-04).
 * Access token: 15 min Bearer token. Refresh token: 7 days, HttpOnly cookie (also accepted in the body).
 */
class AuthController extends Controller
{
    public function login(Request $request): JsonResponse
    {
        $data = $request->validate(['email' => 'required|email', 'password' => 'required|string']);
        $cfg = config('adl.auth');
        $user = User::where('email', mb_strtolower(trim($data['email'])))->first();

        if ($user?->locked_until?->isFuture()) {
            throw new ApiException('ACCOUNT_LOCKED', 'الحساب مقفل مؤقتًا بسبب محاولات دخول خاطئة. حاول بعد '.
                (int) ceil(now()->diffInMinutes($user->locked_until)).' دقيقة.', 423);
        }
        if (! $user || ! Hash::check($data['password'], $user->password)) {
            if ($user) {
                $user->failed_attempts++;
                if ($user->failed_attempts >= $cfg['max_failed_attempts']) {
                    $user->locked_until = now()->addMinutes($cfg['lock_minutes']);
                    $user->failed_attempts = 0;
                    Audit::log('قفل حساب بعد محاولات فاشلة', 'user', $user->id, null, null, null, $user);
                }
                $user->save();
            }
            throw new ApiException('INVALID_CREDENTIALS', 'البريد الإلكتروني أو كلمة المرور غير صحيحة.', 401);
        }
        if ($user->status !== 'active' || (! $user->isSysAdmin() && $user->organization?->status === 'suspended')) {
            throw new ApiException('ACCOUNT_DISABLED', 'الحساب أو المؤسسة موقوفة. تواصل مع مدير النظام.', 403);
        }

        $user->forceFill(['failed_attempts' => 0, 'locked_until' => null, 'last_login_at' => now()])->save();

        return $this->issueTokens($user);
    }

    public function refresh(Request $request): JsonResponse
    {
        $raw = $request->cookie(config('adl.auth.refresh_cookie')) ?? $request->input('refreshToken');
        $token = $raw ? PersonalAccessToken::findToken($raw) : null;
        if (! $token || ! $token->can('refresh') || $token->expires_at?->isPast()) {
            throw new ApiException('INVALID_REFRESH', 'انتهت الجلسة. سجّل الدخول من جديد.', 401);
        }
        $user = $token->tokenable;
        $sid = str_contains($token->name, ':') ? explode(':', $token->name, 2)[1] : null;
        $session = fn () => PersonalAccessToken::where('tokenable_id', $token->tokenable_id)
            ->whereIn('name', ["access:$sid", "refresh:$sid"]);

        // US-01: the session ends after N minutes without any API request, even if the refresh token is still valid.
        $lastActivity = PersonalAccessToken::where('tokenable_id', $token->tokenable_id)->where('name', "access:$sid")
            ->selectRaw('max(coalesce(last_used_at, created_at)) as t')->value('t');
        $idle = (int) config('adl.auth_idle_minutes');
        if (! $sid || ! $lastActivity || now()->diffInMinutes($lastActivity, true) > $idle) {
            $session()->delete();
            throw new ApiException('SESSION_IDLE', "انتهت الجلسة بعد أكثر من {$idle} دقيقة دون نشاط. سجّل الدخول من جديد.", 401);
        }

        $session()->delete();   // rotate: old access + refresh tokens of this session are revoked
        if (! $user || $user->status !== 'active' || (! $user->isSysAdmin() && $user->organization?->status === 'suspended')) {
            throw new ApiException('ACCOUNT_DISABLED', 'الحساب أو المؤسسة موقوفة.', 403);
        }

        return $this->issueTokens($user, $sid);
    }

    public function logout(Request $request): JsonResponse
    {
        $request->user()->tokens()->delete();

        return Api::ok(['loggedOut' => true])
            ->withCookie($this->refreshCookie(Cookie::create(config('adl.auth.refresh_cookie'))->withExpires(1)));
    }

    public function me(Request $request): JsonResponse
    {
        return Api::ok(Present::user($request->user()));
    }

    /** Access + refresh tokens share a session id ("access:<sid>", "refresh:<sid>") for idle tracking. */
    private function issueTokens(User $user, ?string $sid = null): JsonResponse
    {
        $cfg = config('adl.auth');
        $sid ??= Str::random(16);
        $access = $user->createToken("access:$sid", ['access'], now()->addMinutes($cfg['access_ttl_minutes']));
        $refresh = $user->createToken("refresh:$sid", ['refresh'], now()->addDays($cfg['refresh_ttl_days']));

        $cookie = Cookie::create($cfg['refresh_cookie'], $refresh->plainTextToken)
            ->withExpires(now()->addDays($cfg['refresh_ttl_days']))
            ->withHttpOnly(true);
        $cookie = $this->refreshCookie($cookie);

        // Cross-site deployments cannot rely on the cookie (see config/adl.php), so the
        // refresh token also travels in the body when the caller comes from another origin.
        $inBody = $cfg['refresh_in_body'] || ($cfg['cross_site_refresh'] && $this->isCrossSite(request()));

        return Api::ok([
            'user' => Present::user($user),
            'accessToken' => $access->plainTextToken,
            'tokenType' => 'Bearer',
            'expiresIn' => $cfg['access_ttl_minutes'] * 60,
            'refreshToken' => $inBody ? $refresh->plainTextToken : null,
        ])->withCookie($cookie);
    }

    /**
     * Same cookie policy on issue and on logout: path /api so it is only sent to the API,
     * Secure + SameSite=None on HTTPS (required for cross-site XHR), lax on plain-HTTP local dev.
     */
    private function refreshCookie(Cookie $cookie): Cookie
    {
        $secure = request()->isSecure();

        return $cookie->withPath('/api')->withSecure($secure)->withSameSite($secure ? 'none' : 'lax');
    }

    /** True when the browser request originates from a host other than this API's host. */
    private function isCrossSite(Request $request): bool
    {
        $origin = $request->headers->get('Origin') ?: $request->headers->get('Referer');
        $host = $origin ? parse_url($origin, PHP_URL_HOST) : null;

        return $host !== null && ! in_array($host, [$request->getHost(), 'localhost', '127.0.0.1'], true);
    }
}
