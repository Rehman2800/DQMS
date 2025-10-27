<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;

class Role extends Model
{
    public function users() {

    }
    protected function name(): Attribute
    {
        return Attribute::make(
            get: fn($value) => ucwords(str_replace('_', ' ', (strtolower($value)))),
        );
    }
}
