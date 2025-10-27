<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Service extends Model
{
    use SoftDeletes;

    protected $guarded = [];
    public $timestamps = true;

    public function branches()
    {
        return $this->belongsToMany(Service::class)
            ->using(BranchService::class)
            ->withPivot('status', 'avg_wait_time')
            ->withTimestamps();
    }

    public function counters() {
        return $this->belongsToMany(Counter::class)
            ->using(CounterService::class)
            ->withPivot('est_wait_time', 'service_status')
            ->withTimestamps();
    }
}
