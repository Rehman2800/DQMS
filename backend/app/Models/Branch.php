<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Branch extends Model
{
    use SoftDeletes;

    protected $guarded = [];
    public $timestamps = true;

    public function services()
    {
        return $this->belongsToMany(Service::class)
            ->using(BranchService::class)
            ->withPivot('status', 'avg_wait_time')
            ->withTimestamps();
    }
}


