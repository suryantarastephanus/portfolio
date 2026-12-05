<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PortfolioComment extends Model
{
    protected $fillable = [
        'author_name',
        'message',
        'is_pinned',
        'is_approved',
        'ip_address',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'is_pinned' => 'boolean',
            'is_approved' => 'boolean',
        ];
    }
}
