<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class ProjectResource extends JsonResource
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

            'client_name' => $this->client_name,
            'location' => $this->location,
            'completion_date' => $this->completion_date?->format('Y-m-d'),

            'cover_image' => $this->cover_image
                ? Storage::disk('public')->url($this->cover_image)
                : null,

            'is_featured' => $this->is_featured,

            'services' => $this->services->map(fn ($service) => [
                'slug' => $service->slug,
                'title' => $service->getTranslation('title', $locale),
            ]),

            'gallery' => $this->images->map(fn ($image) => [
                'id' => $image->id,
                'image' => Storage::disk('public')->url($image->image_path),
                'alt_text' => $image->getTranslation('alt_text', $locale),
                'caption' => $image->getTranslation('caption', $locale),
                'sort_order' => $image->sort_order,
            ]),

            'seo' => [
                'title' => $this->getTranslation('seo_title', $locale),
                'description' => $this->getTranslation('seo_description', $locale),
            ],

            'published_at' => $this->published_at?->toISOString(),
        ];
    }
}
