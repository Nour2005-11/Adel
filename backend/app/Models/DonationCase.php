<?php

namespace App\Models;

use App\Models\Concerns\HasPrefixedId;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * A case a partner organisation chose to publish on the donor portal.
 * Only published cases are readable without authentication.
 */
class DonationCase extends Model
{
    use HasPrefixedId;

    public const ID_PREFIX = 'DC';

    protected $fillable = ['household_id', 'region_id', 'category', 'public_alias', 'family_size', 'children',
        'headline_ar', 'headline_en', 'summary_ar', 'summary_en', 'story_ar', 'story_en', 'factors', 'needs',
        'priority_score', 'verified_by', 'verified_at', 'last_visit_at', 'target_amount', 'raised_amount',
        'currency', 'delivery_mode', 'closes_at', 'status', 'published_at'];

    protected $casts = [
        'factors' => 'array',
        'needs' => 'array',
        'family_size' => 'integer',
        'children' => 'integer',
        'priority_score' => 'integer',
        'target_amount' => 'float',
        'raised_amount' => 'float',
        'verified_at' => 'datetime',
        'last_visit_at' => 'datetime',
        'closes_at' => 'datetime',
        'published_at' => 'datetime',
    ];

    public function household(): BelongsTo
    {
        return $this->belongsTo(Household::class);
    }

    public function region(): BelongsTo
    {
        return $this->belongsTo(Region::class);
    }

    public function organisation(): BelongsTo
    {
        return $this->belongsTo(Organization::class, 'verified_by');
    }

    public function donations(): HasMany
    {
        return $this->hasMany(Donation::class, 'case_id');
    }

    public function scopePublished(Builder $query): Builder
    {
        return $query->where('status', 'published');
    }

    public function remaining(): float
    {
        return max(0, (float) $this->target_amount - (float) $this->raised_amount);
    }

    public function progress(): int
    {
        return $this->target_amount > 0 ? min(100, (int) round($this->raised_amount / $this->target_amount * 100)) : 0;
    }
}
