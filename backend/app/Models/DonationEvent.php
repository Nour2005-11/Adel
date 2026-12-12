<?php

namespace App\Models;

use App\Models\Concerns\HasPrefixedId;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * One line in the donor's tracker. Append-only by design: rows are written
 * once and never edited, which is what lets the tracker claim "this is the
 * record, unchanged".
 */
class DonationEvent extends Model
{
    use HasPrefixedId;

    public const ID_PREFIX = 'EV';

    public $timestamps = false;

    protected $fillable = ['donation_id', 'stage', 'status', 'actor_type', 'actor_id', 'actor_label_ar',
        'actor_label_en', 'note_ar', 'note_en', 'proof', 'occurred_at', 'created_at'];

    protected $casts = [
        'proof' => 'array',
        'occurred_at' => 'datetime',
        'created_at' => 'datetime',
    ];

    protected static function booted(): void
    {
        static::creating(fn (self $event) => $event->created_at ??= now());
    }

    public function donation(): BelongsTo
    {
        return $this->belongsTo(Donation::class);
    }
}
