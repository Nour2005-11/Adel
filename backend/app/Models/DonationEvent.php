<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/** One immutable step of a donation's journey (pledged → confirmed → dispatched → delivered). */
class DonationEvent extends Model
{
    protected $fillable = ['donation_id', 'status', 'title', 'note', 'actor', 'occurred_at'];

    protected $casts = ['occurred_at' => 'datetime'];

    public function donation(): BelongsTo
    {
        return $this->belongsTo(Donation::class);
    }
}
