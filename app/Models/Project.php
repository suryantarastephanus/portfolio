<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    protected $fillable = [
        'slug',
        'title',
        'subtitle',
        'category',
        'pillars',
        'description',
        'features',
        'tech_stack',
        'live_url',
        'repo_url',
        'thumbnail_path',
        'video_path',
        'screenshots',
        'status',
        'sort_order',
        'is_featured',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'pillars' => 'array',
            'features' => 'array',
            'tech_stack' => 'array',
            'screenshots' => 'array',
            'is_featured' => 'boolean',
        ];
    }

    public function getRouteKeyName(): string
    {
        return 'slug';
    }
}
