<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Relations\Pivot;
use Illuminate\Database\Eloquent\SoftDeletes;

class CounterService extends Pivot
{
    use SoftDeletes;

    protected $table = 'counter_service';
    protected $guarded = [];
}
