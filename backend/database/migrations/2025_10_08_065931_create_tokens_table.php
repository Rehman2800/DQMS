<?php

use App\Models\Branch;
use App\Models\Counter;
use App\Models\Service;
use App\Models\User;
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
        Schema::create('tokens', function (Blueprint $table) {
            $table->id();
            $table->integer('number');
            $table->enum('status', ['waiting','inprogress','completed','cancelled','noshow'])->default('waiting');
            $table->smallInteger('est_wait_time')->nullable();
            $table->smallInteger('time_taken')->nullable();
            $table->boolean('redirected')->default(false);
            $table->text('redirect_reason')->nullable();
            $table->timestamp('ndate')->useCurrent()->index();

            // It will set today date as default
            $table->foreignIdFor(User::class)->constrained();
            $table->foreignIdFor(Service::class)->constrained();
            $table->foreignIdFor(Counter::class)->constrained();
            $table->foreignIdFor(Branch::class)->constrained();

            $table->unique(['number', 'ndate', 'branch_id']);
            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tokens');
    }
};
