<?php

namespace App\Models;

use App\Models\Concerns\HasPrefixedId;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * A need a donor can pick, written at neighbourhood level by the partner organization.
 * It never references a household row: the link back to a real family stays inside the
 * operational system, so publishing a case can never expose anyone.
 */
class GivingCase extends Model
{
    use HasPrefixedId;

    public const ID_PREFIX = 'C';

    protected $fillable = ['title', 'summary', 'story', 'region_id', 'need_type_id', 'household_size',
        'goal_amount', 'raised_amount', 'currency', 'urgency', 'status', 'org_id',
        'verified_at', 'verification_note', 'published_at', 'delivered_at'];

    protected $casts = [
        'goal_amount' => 'float',
        'raised_amount' => 'float',
        'verified_at' => 'datetime',
        'published_at' => 'datetime',
        'delivered_at' => 'datetime',
    ];

    public function donations(): HasMany
    {
        return $this->hasMany(Donation::class, 'case_id');
    }

    public function region(): BelongsTo
    {
        return $this->belongsTo(Region::class);
    }

    public function organization(): BelongsTo
    {
        return $this->belongsTo(Organization::class, 'org_id');
    }

    /** Only what the public may see: verified, published and still taking pledges. */
    public function scopePubliclyVisible(Builder $q): Builder
    {
        return $q->whereNotNull('published_at')->whereNotNull('verified_at')
            ->whereIn('status', ['open', 'funded']);
    }

    public function progressPercent(): int
    {
        return $this->goal_amount > 0 ? min(100, (int) round($this->raised_amount / $this->goal_amount * 100)) : 0;
    }
}
