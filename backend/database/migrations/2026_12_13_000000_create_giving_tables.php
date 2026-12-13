<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Donor-facing giving layer: a case a donor can choose, the pledge they make,
 * and the append-only trail of events that proves where the money went.
 *
 * Deliberately separated from `households`: a public case never points at a real
 * family record. It describes a need at neighbourhood level, published by the
 * partner organization that will deliver it (protection by design).
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('giving_cases', function (Blueprint $table) {
            $table->string('id', 40)->primary();
            $table->string('title');
            $table->string('summary', 300);                 // one emotional line, no identifiers
            $table->text('story');                          // the human story, written by the partner
            $table->string('region_id', 40)->index();
            $table->string('need_type_id', 40)->nullable(); // food, water, shelter, medicine…
            $table->unsignedSmallInteger('household_size')->default(1);
            $table->decimal('goal_amount', 10, 2);
            $table->decimal('raised_amount', 10, 2)->default(0);
            $table->char('currency', 3)->default('USD');
            $table->enum('urgency', ['critical', 'high', 'medium'])->default('high')->index();
            $table->enum('status', ['open', 'funded', 'delivered', 'closed'])->default('open')->index();
            $table->string('org_id', 40)->index();          // partner that delivers and reports back
            $table->timestamp('verified_at')->nullable();   // partner confirmed the need
            $table->string('verification_note')->nullable();
            $table->timestamp('published_at')->nullable();
            $table->timestamp('delivered_at')->nullable();
            $table->timestamps();
        });

        Schema::create('donations', function (Blueprint $table) {
            $table->string('id', 40)->primary();
            $table->string('case_id', 40)->index();
            $table->decimal('amount', 10, 2);
            $table->char('currency', 3)->default('USD');
            $table->string('donor_name')->nullable();
            $table->string('donor_email')->nullable();      // never returned by the public API
            $table->string('tracking_code', 24)->unique();  // what the donor keeps
            $table->enum('status', ['pledged', 'confirmed', 'dispatched', 'delivered', 'cancelled'])
                ->default('pledged')->index();
            $table->string('channel', 30)->default('demo'); // card, bank_transfer, wallet, cash…
            $table->timestamps();
        });

        // Append-only: a donation's history is never rewritten, only extended.
        Schema::create('donation_events', function (Blueprint $table) {
            $table->id();
            $table->string('donation_id', 40)->index();
            $table->enum('status', ['pledged', 'confirmed', 'dispatched', 'delivered', 'cancelled']);
            $table->string('title');
            $table->string('note', 500)->nullable();
            $table->string('actor')->nullable();            // partner staff member, no donor data
            $table->timestamp('occurred_at');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('donation_events');
        Schema::dropIfExists('donations');
        Schema::dropIfExists('giving_cases');
    }
};
