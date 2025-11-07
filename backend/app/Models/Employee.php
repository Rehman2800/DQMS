<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\SoftDeletes;

class Employee extends Model
{
    use SoftDeletes;
    protected $guarded = [];
    public $timestamps = true;


    public function users(): HasOne
    {
        return $this->hasOne(User::class);
    }

    public function branches(): BelongsTo
    {
        return $this->BelongsTo(Branch::class);
    }

    public function counters(): BelongsTo
    {
        return $this->belongsTo(Counter::class);
    }
}
