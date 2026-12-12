<?php

namespace App\Models;

use App\Models\Concerns\HasPrefixedId;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * A donor's pledge against one case. `public_code` is the only thing the
 * donor needs to follow it — it is random, never derived from personal data,
 * and it is the sole key the tracker accepts.
 */
class Donation extends Model
{
    use HasPrefixedId;

    public const ID_PREFIX = 'DN';

    /** Crockford base32 minus look-alikes (no I, L, O, U, 0, 1). */
    private const CODE_ALPHABET = '23456789ACDEFGHJKMNPQRTUVWXYZ';

    protected $fillable = ['case_id', 'public_code', 'amount', 'currency', 'method', 'anonymous', 'contact_hash', 'status'];

    protected $casts = [
        'amount' => 'float',
        'anonymous' => 'boolean',
    ];

    protected static function booted(): void
    {
        static::creating(function (self $donation) {
            $donation->public_code ??= self::newPublicCode();
        });
    }

    public static function newPublicCode(int $length = 8): string
    {
        do {
            $code = '';
            for ($i = 0; $i < $length; $i++) {
                $code .= self::CODE_ALPHABET[random_int(0, strlen(self::CODE_ALPHABET) - 1)];
            }
        } while (self::where('public_code', $code)->exists());

        return $code;
    }

    public function case(): BelongsTo
    {
        return $this->belongsTo(DonationCase::class, 'case_id');
    }

    public function events(): HasMany
    {
        return $this->hasMany(DonationEvent::class)->orderBy('occurred_at');
    }
}
