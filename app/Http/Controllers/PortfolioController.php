<?php

namespace App\Http\Controllers;

use App\Models\Certificate;
use App\Models\ContactMessage;
use App\Models\PortfolioComment;
use App\Models\Project;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PortfolioController extends Controller
{
    public function index(): Response
    {
        $projects = Project::query()
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get();

        $certificates = Certificate::query()
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get();

        $comments = PortfolioComment::query()
            ->where('is_approved', true)
            ->orderByDesc('is_pinned')
            ->latest()
            ->limit(30)
            ->get();

        return Inertia::render('welcome', [
            'projects' => $projects,
            'certificates' => $certificates,
            'comments' => $comments,
            'stats' => [
                'projectsCount' => $projects->count(),
                'certificatesCount' => $certificates->count(),
                'yearsExperience' => 4,
            ],
        ]);
    }

    public function show(Project $project): Response
    {
        $relatedProjects = Project::query()
            ->where('id', '!=', $project->id)
            ->orderBy('sort_order')
            ->limit(3)
            ->get(['id', 'slug', 'title', 'category', 'thumbnail_path', 'status']);

        return Inertia::render('projects/show', [
            'project' => $project,
            'relatedProjects' => $relatedProjects,
        ]);
    }

    public function storeComment(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'author_name' => ['required', 'string', 'min:2', 'max:80'],
            'message' => ['required', 'string', 'min:3', 'max:1000'],
        ]);

        PortfolioComment::create([
            'author_name' => strip_tags(trim($validated['author_name'])),
            'message' => strip_tags(trim($validated['message'])),
            'is_pinned' => false,
            'is_approved' => true,
            'ip_address' => $request->ip(),
        ]);

        return back()->with('success', 'Komentar berhasil ditambahkan.');
    }

    public function storeContact(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'min:2', 'max:100'],
            'email' => ['required', 'email', 'max:150'],
            'subject' => ['nullable', 'string', 'max:150'],
            'message' => ['required', 'string', 'min:5', 'max:2000'],
        ]);

        ContactMessage::create([
            'name' => strip_tags(trim($validated['name'])),
            'email' => trim($validated['email']),
            'subject' => isset($validated['subject']) ? strip_tags(trim($validated['subject'])) : null,
            'message' => strip_tags(trim($validated['message'])),
        ]);

        return back()->with('success', 'Pesan Anda berhasil dikirim! Terima kasih telah menghubungi.');
    }
}
