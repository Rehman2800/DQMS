<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->string('first_name', 30);
            $table->string('last_name', 30);
            $table->string('email', 50)->unique();
            $table->string('password', 255);
            $table->enum('gender', ['male', 'female', 'prefer_not_to_say']);
            $table->date('date_of_birth');
            $table->string('phone_number', 25);
            $table->string('location',100);
            $table->text('address');
            $table->string('profile_pic', 255)->nullable();
            $table->boolean("is_employee")->default(false);
            $table->enum('status', ['active', 'blocked', 'archived'])->default('active');
            $table->timestamp('email_verified_at')->nullable();
            $table->softDeletes();
            $table->timestamps();
        });

        Schema::create('password_reset_tokens', function (Blueprint $table) {
            $table->string('email')->primary();
            $table->string('token');
            $table->timestamp('created_at')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('users');
        Schema::dropIfExists('password_reset_tokens');
    }
};
