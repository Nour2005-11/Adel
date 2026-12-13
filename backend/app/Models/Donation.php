<?php

namespace App\Models;

use App\Models\Concerns\HasPrefixedId;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Donation extends Model
{
    use HasPrefixedId;

    public const ID_PREFIX = 'D';

    protected $fillable = ['case_id', 'amount', 'currency', 'donor_name', 'donor_email',
        'tracking_code', 'status', 'channel'];

    protected $hidden = ['donor_email'];

    protected $casts = ['amount' => 'float'];

    public function case(): BelongsTo
    {
        return $this->belongsTo(GivingCase::class, 'case_id');
    }

    public function events(): HasMany
    {
        return $this->hasMany(DonationEvent::class)->orderBy('occurred_at')->orderBy('id');
    }

    /** Add a step to the trail. The donation row always reflects the latest step. */
    public function advance(string $status, string $title, ?string $note = null, ?string $actor = null): DonationEvent
    {
        $event = $this->events()->create([
            'status' => $status,
            'title' => $title,
            'note' => $note,
            'actor' => $actor,
            'occurred_at' => now(),
        ]);

        $this->forceFill(['status' => $status])->save();

        return $event;
    }
}
