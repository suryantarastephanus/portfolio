<?php

namespace App\Http\Controllers;

use App\Models\Project;
use Illuminate\Http\Response;
use XMLWriter;

class SitemapController extends Controller
{
    public function index(): Response
    {
        $projects = Project::query()
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get(['slug', 'updated_at']);

        $latestProjectUpdate = $projects->max('updated_at');

        $xml = new XMLWriter;
        $xml->openMemory();
        $xml->setIndent(true);
        $xml->setIndentString('    ');
        $xml->startDocument('1.0', 'UTF-8');

        $xml->startElement('urlset');
        $xml->writeAttribute('xmlns', 'http://www.sitemaps.org/schemas/sitemap/0.9');

        $this->writeUrl(
            $xml,
            route('home'),
            $latestProjectUpdate?->toAtomString(),
            'weekly',
            '1.0',
        );

        foreach ($projects as $project) {
            $this->writeUrl(
                $xml,
                route('projects.show', $project),
                $project->updated_at?->toAtomString(),
                'monthly',
                '0.8',
            );
        }

        $xml->endElement();
        $xml->endDocument();

        return response($xml->outputMemory(), 200, [
            'Content-Type' => 'application/xml; charset=UTF-8',
        ]);
    }

    public function robots(): Response
    {
        $content = implode("\n", [
            'User-agent: *',
            'Disallow: /dashboard',
            'Disallow: /settings',
            'Disallow: /users',
            'Disallow: /login',
            'Disallow: /register',
            '',
            'Sitemap: '.route('sitemap'),
            '',
        ]);

        return response($content, 200, [
            'Content-Type' => 'text/plain; charset=UTF-8',
        ]);
    }

    private function writeUrl(
        XMLWriter $xml,
        string $loc,
        ?string $lastmod,
        string $changefreq,
        string $priority,
    ): void {
        $xml->startElement('url');
        $xml->writeElement('loc', $loc);

        if ($lastmod !== null) {
            $xml->writeElement('lastmod', $lastmod);
        }

        $xml->writeElement('changefreq', $changefreq);
        $xml->writeElement('priority', $priority);
        $xml->endElement();
    }
}
