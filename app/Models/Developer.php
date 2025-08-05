<?php

namespace App\Models;

use App\Enum\ActiveStatus;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Developer extends Model
{
    /** @use HasFactory<\Database\Factories\DeveloperFactory> */
    use HasFactory, SoftDeletes;
    protected $casts = [
        'status' => ActiveStatus::class,
    ];

    protected $fillable = [
        'name',
        'slug',
        'email',
        'phone',
        'address',
        'website',
        'status',
        'logo_path',
    ];

    protected $appends = ['status_label'];

    public function getStatusLabelAttribute(): string
    {
        return $this->status->name;
    }
}
