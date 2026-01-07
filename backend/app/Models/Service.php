<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Service extends Model
{
    use SoftDeletes;

    protected $fillable = ['code', 'name', 'description'];
    public $timestamps = true;

    public function branches(): BelongsToMany
    {
        return $this->belongsToMany(Branch::class)
            ->using(BranchService::class)
            ->withPivot('status', 'avg_wait_time', 'deleted_at')
            ->withTimestamps();
    }

    public function counters():BelongsToMany
    {
        return $this->belongsToMany(Counter::class)
            ->using(CounterService::class)
            ->withPivot('est_wait_time', 'service_status')
            ->withTimestamps();
    }

    public function tokens(): HasMany
    {
        return $this->hasMany(Token::class);
    }
}
