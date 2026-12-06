<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\PartnerResource;
use App\Models\Partner;

class PartnerController extends Controller
{
    public function index()
    {
        $partners = Partner::published()
            ->orderBy('sort_order')
            ->orderBy('name')
            ->get();

        return PartnerResource::collection($partners);
    }

    public function show(string $slug)
    {
        $partner = Partner::published()
            ->where('slug', $slug)
            ->firstOrFail();

        return new PartnerResource($partner);
    }
}
