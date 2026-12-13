<?php

namespace Tests\Feature;

use App\Models\AuditLog;
use App\Models\Household;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

/**
 * NFR-02 / FR-03: identifiers are masked for every operating role and only leave the
 * server through an explicit, reasoned, audited reveal. Plus the cross-site session
 * behaviour that keeps the deployed demo from logging people out every 15 minutes.
 */
class PiiAndSessionTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        putenv('ADL_SEED_HOUSEHOLDS=40');
        $this->seed(DatabaseSeeder::class);
    }

    private function login(string $email, array $headers = []): \Illuminate\Testing\TestResponse
    {
        return $this->postJson('/api/v1/auth/login', ['email' => $email, 'password' => 'demo1234'], $headers);
    }

    private function as(string $email): static
    {
        return $this->withToken($this->login($email)->json('data.accessToken'));
    }

    public function test_field_officer_sees_masked_identifiers(): void
    {
        $rows = $this->as('nour@adl.ps')->getJson('/api/v1/households?pageSize=5')->assertOk()->json('data');
        $this->assertNotEmpty($rows);

        foreach ($rows as $row) {
            if ($row['nationalId'] !== null) {
                $this->assertStringContainsString('•', (string) $row['nationalId']);
                $this->assertDoesNotMatchRegularExpression('/^\d{9}$/', (string) $row['nationalId']);
            }
            if ($row['phone'] !== null) {
                $this->assertStringContainsString('•', (string) $row['phone']);
            }
        }

        $h = Household::whereNotNull('national_id')->whereIn('region_id', ['gaza', 'khanyounis'])->firstOrFail();
        $show = $this->getJson("/api/v1/households/{$h->id}")->assertOk()->json('data');
        $this->assertNotSame($h->national_id, $show['nationalId']);
        $this->assertStringEndsWith(substr($h->national_id, -3), $show['nationalId']);
    }

    public function test_reviewer_is_masked_too_and_only_sys_admin_sees_full_values(): void
    {
        $this->app['auth']->forgetGuards();
        $reviewer = $this->as('sami@adl.ps')->getJson('/api/v1/households?pageSize=1')->assertOk()->json('data.0');
        $this->assertStringContainsString('•', (string) $reviewer['nationalId']);

        $this->app['auth']->forgetGuards();
        $admin = $this->as('heba@adl.ps')->getJson('/api/v1/households?pageSize=1')->assertOk()->json('data.0');
        $this->assertMatchesRegularExpression('/^\d{9}$/', (string) $admin['nationalId']);
        $this->assertDoesNotMatchRegularExpression('/•/', (string) $admin['phone']);
    }

    public function test_reveal_needs_a_reason_returns_full_values_and_is_audited(): void
    {
        $h = Household::whereNotNull('national_id')->whereIn('region_id', ['gaza', 'khanyounis'])->firstOrFail();
        $this->as('nour@adl.ps');

        $this->postJson("/api/v1/households/{$h->id}/reveal", [])
            ->assertStatus(422)->assertJsonPath('error.code', 'VALIDATION');

        $this->postJson("/api/v1/households/{$h->id}/reveal", ['reason' => 'اتصال هاتفي لتأكيد موعد التوزيع'])
            ->assertOk()
            ->assertJsonPath('data.nationalId', $h->national_id)
            ->assertJsonPath('data.phone', $h->phone);

        $entry = AuditLog::where('action', 'كشف بيانات الهوية والاتصال')->where('entity_id', $h->id)->first();
        $this->assertNotNull($entry);
        $this->assertSame('اتصال هاتفي لتأكيد موعد التوزيع', $entry->reason);
        $this->assertNull($entry->before);
        $this->assertNull($entry->after);
    }

    public function test_reveal_respects_role_and_region_scope(): void
    {
        $row = $this->as('nour@adl.ps')->getJson('/api/v1/households?pageSize=1')->assertOk()->json('data.0');
        $this->app['auth']->forgetGuards();

        $this->as('rana@adl.ps')->postJson("/api/v1/households/{$row['id']}/reveal", ['reason' => 'سبب كافٍ للكشف'])
            ->assertStatus(403);

        $this->app['auth']->forgetGuards();
        $outside = Household::where('region_id', 'rafah')->first();
        $this->as('nour@adl.ps')->postJson("/api/v1/households/{$outside->id}/reveal", ['reason' => 'سبب كافٍ للكشف'])
            ->assertStatus(404);
    }

    public function test_cross_site_login_returns_a_refresh_token_in_the_body(): void
    {
        config(['adl.auth.refresh_in_body' => false, 'adl.auth.cross_site_refresh' => true]);

        $crossSite = $this->login('nour@adl.ps', ['Origin' => 'https://nour2005-11.github.io'])->assertOk();
        $this->assertNotNull($crossSite->json('data.refreshToken'));

        // Same-origin callers keep relying on the HttpOnly cookie alone.
        $sameSite = $this->login('nour@adl.ps')->assertOk();
        $this->assertNull($sameSite->json('data.refreshToken'));
    }

    public function test_refresh_cookie_is_secure_and_none_behind_https(): void
    {
        $res = $this->login('nour@adl.ps', [
            'Origin' => 'https://nour2005-11.github.io',
            'X-Forwarded-Proto' => 'https',
        ])->assertOk();

        $cookie = collect($res->headers->getCookies())->firstWhere(fn ($c) => $c->getName() === 'adl_refresh');
        $this->assertNotNull($cookie);
        $this->assertTrue($cookie->isSecure());
        $this->assertSame('none', $cookie->getSameSite());
    }
}
