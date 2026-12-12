<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Donor portal (public, no login): cases that partner organisations publish,
 * pledges made against them, and the append-only event log that a donor
 * follows in the tracker.
 *
 * Privacy: a case row never stores a name, phone, national ID or exact
 * address. `public_alias` is a pseudonym written by the publishing officer.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('donation_cases', function (Blueprint $table) {
            $table->string('id', 40)->primary();
            // The household file this case was opened from. Kept private: the
            // public API never exposes it.
            $table->string('household_id', 40)->nullable()->index();
            $table->string('region_id', 40)->index();
            $table->string('category', 20)->index();
            $table->string('public_alias', 120);
            $table->unsignedSmallInteger('family_size')->default(1);
            $table->unsignedSmallInteger('children')->default(0);
            $table->string('headline_ar', 200);
            $table->string('headline_en', 200)->nullable();
            $table->text('summary_ar');
            $table->text('summary_en')->nullable();
            $table->text('story_ar');
            $table->text('story_en')->nullable();
            $table->json('factors')->nullable();          // [{ar, en}] reasons for the priority
            $table->json('needs')->nullable();            // [{item:{ar,en}, qty, unit}]
            $table->unsignedTinyInteger('priority_score')->default(0);
            $table->string('verified_by', 40)->index();   // organisation id
            $table->timestamp('verified_at')->nullable();
            $table->timestamp('last_visit_at')->nullable();
            $table->decimal('target_amount', 12, 2);
            $table->decimal('raised_amount', 12, 2)->default(0);
            $table->string('currency', 3)->default('ILS');
            $table->string('delivery_mode', 20)->default('inkind'); // inkind | cash
            $table->timestamp('closes_at')->nullable();
            $table->string('status', 20)->default('draft')->index(); // draft | published | funded | closed
            $table->timestamp('published_at')->nullable();
            $table->timestamps();
        });

        Schema::create('donations', function (Blueprint $table) {
            $table->string('id', 40)->primary();
            $table->string('case_id', 40)->index();
            // The donor's only key to their own pledge: random, unguessable,
            // and never derived from personal data.
            $table->string('public_code', 16)->unique();
            $table->decimal('amount', 12, 2);
            $table->string('currency', 3)->default('ILS');
            $table->string('method', 20)->default('cash');       // cash | inkind | card | transfer
            $table->boolean('anonymous')->default(false);
            // Optional contact, stored as a keyed hash only — the platform
            // never keeps the donor's email or phone in clear text.
            $table->string('contact_hash', 64)->nullable();
            $table->string('status', 20)->default('received')->index(); // received | verified | procured | delivered | confirmed | refunded | cancelled
            $table->timestamps();
        });

        Schema::create('donation_events', function (Blueprint $table) {
            $table->string('id', 40)->primary();
            $table->string('donation_id', 40)->index();
            $table->string('stage', 20);            // received | verified | procured | delivered | confirmed
            $table->string('status', 20)->default('done'); // done | active | pending
            $table->string('actor_type', 20)->default('system'); // system | organisation | officer | family | supplier
            $table->string('actor_id', 40)->nullable();
            $table->string('actor_label_ar', 160)->nullable();
            $table->string('actor_label_en', 160)->nullable();
            $table->text('note_ar')->nullable();
            $table->text('note_en')->nullable();
            $table->json('proof')->nullable();      // {photoHash, receiptHash, gps, amountSpent, items:[{ar,en,qty,price}]}
            $table->timestamp('occurred_at')->nullable();
            $table->timestamp('created_at')->nullable();

            // Append-only: the controller never updates or deletes a row here.
            $table->index(['donation_id', 'occurred_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('donation_events');
        Schema::dropIfExists('donations');
        Schema::dropIfExists('donation_cases');
    }
};
