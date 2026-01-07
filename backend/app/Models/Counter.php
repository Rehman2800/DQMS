<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\SoftDeletes;

class Counter extends Model
{
    use SoftDeletes;

    public $timestamps = true;
    protected $fillable = ['number', 'status','location', 'branch_id'];

    public function services(): BelongsToMany
    {
        return $this->belongsToMany(Service::class)
            ->using(CounterService::class)
            ->withPivot('est_wait_time', 'service_status')
            ->withTimestamps();
    }

    public function employees(): HasMany
    {
        return $this->hasMany(Employee::class);
    }

    public function tokens(): HasMany
    {
        return $this->hasMany(Token::class);
    }

    public function branch(): HasOne
    {
        return $this->hasOne(Branch::class);
    }

}
