<?php

use App\Models\Project;
use Database\Seeders\PortfolioSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

test('sitemap returns valid xml with home and seeded project urls', function (): void {
    $this->seed(PortfolioSeeder::class);

    $response = $this->get('/sitemap.xml');

    $response->assertOk();
    expect($response->headers->get('Content-Type'))->toContain('application/xml');

    $xml = simplexml_load_string($response->getContent());
    expect($xml)->not->toBeFalse();

    $urls = [];
    foreach ($xml->url as $url) {
        $urls[] = (string) $url->loc;
    }

    expect($urls)->toContain(route('home'));

    foreach (Project::all() as $project) {
        expect($urls)->toContain(route('projects.show', $project));
    }
});

test('sitemap returns valid xml with home url when no projects exist', function (): void {
    $response = $this->get('/sitemap.xml');

    $response->assertOk();

    $xml = simplexml_load_string($response->getContent());
    expect($xml)->not->toBeFalse();
    expect(count($xml->url))->toBe(1);
    expect((string) $xml->url[0]->loc)->toBe(route('home'));
});

test('robots txt returns valid directives with sitemap url', function (): void {
    $response = $this->get('/robots.txt');

    $response->assertOk();
    expect($response->headers->get('Content-Type'))->toContain('text/plain');
    expect($response->getContent())
        ->toContain('User-agent: *')
        ->toContain('Disallow: /dashboard')
        ->toContain('Sitemap: '.route('sitemap'));
});
