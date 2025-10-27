<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Counter extends Model
{
    use SoftDeletes;

    public $timestamps = true;
    protected $guarded = [];

    public function services()
    {
        return $this->belongsToMany(Service::class)
            ->withPivot('est_wait_time', 'service_status')
            ->withTimestamps();
    }

    public function agents()
    {
        return $this->hasMany(User::class);
    }
}
