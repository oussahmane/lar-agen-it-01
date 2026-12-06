<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class PartnerResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $locale = $request->query('locale', 'fr');

        if (! in_array($locale, ['fr', 'ar'], true)) {
            $locale = 'fr';
        }

        return [
            'id' => $this->id,
            'name' => $this->name,
            'slug' => $this->slug,

            'logo' => $this->logo
                ? Storage::disk('public')->url($this->logo)
                : null,

            'website_url' => $this->website_url,

            'description' => $this->getTranslation(
                'description',
                $locale
            ),

            'is_featured' => $this->is_featured,
            'sort_order' => $this->sort_order,
        ];
    }
}
