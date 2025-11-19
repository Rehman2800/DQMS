<?php

use App\Models\Branch;
use App\Models\Service;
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
        Schema::create('branch_service', function (Blueprint $table) {
            $table->id();
            $table->enum('status', ['active', 'inactive'])->default('active');
            $table->unsignedInteger('avg_wait_time')->nullable();

            $table->foreignIdFor(Branch::class)->constrained();
            $table->foreignIdFor(Service::class)->constrained();
            $table->unique(['branch_id', 'service_id']);

            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('branches_services');
    }
};
