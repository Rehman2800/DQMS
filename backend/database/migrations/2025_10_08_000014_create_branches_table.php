<?php

use App\Models\User;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('branches', function (Blueprint $table) {
            $table->id();
            $table->string('code', 25)->unique();
            $table->string('name', 100);
            $table->string('email', 50);
            $table->decimal('latitude');
            $table->decimal('longitude');
            $table->string('city', 50);
            $table->text('address');
            $table->string('phone_number', 25);
            $table->time('opening_time')->nullable();
            $table->time('closing_time')->nullable();
            $table->boolean('all_time_active')->default(false);
            $table->enum('status', ['active', 'inactive'])->default('inactive');
            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('branches');
    }
};
