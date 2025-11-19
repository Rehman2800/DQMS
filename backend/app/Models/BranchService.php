<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Relations\Pivot;
use Illuminate\Database\Eloquent\SoftDeletes;

class BranchService extends Pivot
{
    use SoftDeletes;

    protected $table = 'branch_service';
    protected $guarded = [];

}
