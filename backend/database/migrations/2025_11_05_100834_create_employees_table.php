<?php

use App\Models\Branch;
use App\Models\Counter;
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
        Schema::create('employees', function (Blueprint $table) {
            $table->id();
            $table->enum('role', ['admin', 'manager', 'service_agent']);
            $table->foreignIdFor(User::class)->nullable()->constrained();
            $table->foreignIdFor(Branch::class)->nullable()->constrained();
            $table->foreignIdFor(Counter::class)->nullable()->constrained();
            $table->enum('status', ['active', 'inactive'])->default('active');
            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('employees');
    }
};
