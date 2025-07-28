<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;

class Permission extends Model
{
    protected $fillable = ['name', 'guard_name'];

    /**
     * Get the model name from the permission name (e.g., 'user' from 'user:read')
     */
    protected function model(): Attribute
    {
        return Attribute::make(
            get: fn () => explode(':', $this->name)[0] ?? null,
        );
    }
}
