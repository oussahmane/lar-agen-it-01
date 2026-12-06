<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spatie\Translatable\HasTranslations;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Service extends Model
{
    use HasTranslations, SoftDeletes;

    protected $fillable = [
        'slug',
        'title',
        'excerpt',
        'description',
        'features',
        'subtitle',
        'overview',
        'capabilities',
        'benefits',
        'keywords',
        'icon',
        'cover_image',
        'seo_title',
        'seo_description',
        'status',
        'is_featured',
        'sort_order',
        'published_at',
    ];

    public array $translatable = [
        'title',
        'excerpt',
        'description',
        'features',
        'subtitle',
        'overview',
        'capabilities',
        'benefits',
        'keywords',
        'seo_title',
        'seo_description',
    ];

    protected function casts(): array
    {
        return [
            'is_featured' => 'boolean',
            'sort_order' => 'integer',
            'published_at' => 'datetime',
        ];
    }

    public function scopePublished($query)
    {
        return $query
            ->where('status', 'published')
            ->whereNotNull('published_at')
            ->where('published_at', '<=', now());
    }

    public function projects(): BelongsToMany
    {
        return $this->belongsToMany(Project::class);
    }
}
