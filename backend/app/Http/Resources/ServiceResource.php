<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class ServiceResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $locale = $request->query('locale', 'fr');

        if (! in_array($locale, ['fr', 'ar'], true)) {
            $locale = 'fr';
        }

        return [
            'id' => $this->id,
            'slug' => $this->slug,

            'title' => $this->getTranslation('title', $locale),
            'excerpt' => $this->getTranslation('excerpt', $locale),
            'description' => $this->getTranslation('description', $locale),
            'features' => $this->getTranslation('features', $locale),

            'subtitle' => $this->getTranslation('subtitle', $locale),
            'overview' => $this->getTranslation('overview', $locale),
            'capabilities' => $this->getTranslation('capabilities', $locale),
            'benefits' => $this->getTranslation('benefits', $locale),
            'keywords' => $this->getTranslation('keywords', $locale),

            'icon' => $this->icon,

            'cover_image' => $this->cover_image
                ? Storage::disk('public')->url($this->cover_image)
                : null,

            'is_featured' => $this->is_featured,
            'sort_order' => $this->sort_order,

            'seo' => [
                'title' => $this->getTranslation('seo_title', $locale),
                'description' => $this->getTranslation('seo_description', $locale),
            ],

            'published_at' => $this->published_at?->toISOString(),
        ];
    }
}
