<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProjectResource;
use App\Models\Project;

class ProjectController extends Controller
{
    public function index()
    {
        $projects = Project::published()
            ->with([
                'images',
                'services' => fn ($query) => $query->published(),
            ])
            ->orderBy('sort_order')
            ->orderByDesc('published_at')
            ->get();

        return ProjectResource::collection($projects);
    }

    public function show(string $slug)
    {
        $project = Project::published()
            ->with([
                'images',
                'services' => fn ($query) => $query->published(),
            ])
            ->where('slug', $slug)
            ->firstOrFail();

        return new ProjectResource($project);
    }
}
