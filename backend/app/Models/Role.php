<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Role extends Model
{
    public function users(): BelongsToMany
    {
        return $this->belongsToMany(User::class);
    }

    protected function name(): Attribute
    {
        return Attribute::make(
            get: fn($value) => ucwords(str_replace('_', ' ', (strtolower($value)))),
        );
    }
}
