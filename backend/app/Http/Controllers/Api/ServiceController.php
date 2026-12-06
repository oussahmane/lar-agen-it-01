<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\ServiceResource;
use App\Models\Service;

class ServiceController extends Controller
{
    public function index()
    {
        $services = Service::published()
            ->orderBy('sort_order')
            ->orderBy('title')
            ->get();

        return ServiceResource::collection($services);
    }

    public function show(string $slug)
    {
        $service = Service::published()
            ->where('slug', $slug)
            ->firstOrFail();

        return new ServiceResource($service);
    }
}
