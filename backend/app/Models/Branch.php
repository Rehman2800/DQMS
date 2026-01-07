<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\SoftDeletes;

class Branch extends Model
{
    use SoftDeletes;

    protected $fillable = ['code', 'name', 'email', 'latitude', 'longitude', 'city', 'address', 'phone_number', 'opening_time', 'closing_time', 'all_time_active', 'status'];
    public $timestamps = true;

    public function services() : BelongsToMany
    {
        return $this->belongsToMany(Service::class)
            ->using(BranchService::class)
            ->withPivot('status', 'avg_wait_time', 'deleted_at')
            ->withTimestamps();
    }


    public function tokens(): HasMany
    {
        return $this->hasMany(Token::class);
    }

    public function employees(): HasMany
    {
        return $this->HasMany(Employee::class);
    }

    public function counters(): HasMany
    {
        return $this->HasMany(Counter::class);
    }


}


