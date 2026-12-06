<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Spatie\Translatable\HasTranslations;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Project extends Model
{
    use HasTranslations, SoftDeletes;

    protected $fillable = [
        'slug',
        'title',
        'excerpt',
        'description',
        'client_name',
        'location',
        'completion_date',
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
        'seo_title',
        'seo_description',
    ];

    protected function casts(): array
    {
        return [
            'completion_date' => 'date',
            'is_featured' => 'boolean',
            'sort_order' => 'integer',
            'published_at' => 'datetime',
        ];
    }

    public function services(): BelongsToMany
    {
        return $this->belongsToMany(Service::class);
    }

    public function scopePublished($query)
    {
        return $query
            ->where('status', 'published')
            ->whereNotNull('published_at')
            ->where('published_at', '<=', now());
    }

    public function images(): HasMany
    {
        return $this->hasMany(ProjectImage::class)->orderBy('sort_order');
    }
}
