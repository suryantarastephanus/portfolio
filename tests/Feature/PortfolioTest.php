<?php

use App\Models\ContactMessage;
use App\Models\PortfolioComment;
use App\Models\Project;
use Database\Seeders\PortfolioSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

test('home page renders seeded portfolio projects and comments', function (): void {
    $this->seed(PortfolioSeeder::class);

    $response = $this->get('/');

    $response->assertOk();
    expect(Project::count())->toBe(7);
});

test('project detail page renders for seeded project slug', function (): void {
    $this->seed(PortfolioSeeder::class);

    $this->get('/projects/waroeng-pos')->assertOk();
    $this->get('/projects/ark-consults')->assertOk();
    $this->get('/projects/digistrike-uivision')->assertOk();
});

test('visitor can post a public comment', function (): void {
    $response = $this->post('/comments', [
        'author_name' => 'Budi Santoso',
        'message' => 'Portofolio yang sangat rapi dan informatif!',
    ]);

    $response->assertRedirect();
    expect(PortfolioComment::where('author_name', 'Budi Santoso')->exists())->toBeTrue();
});

test('visitor can submit a contact message', function (): void {
    $response = $this->post('/contact', [
        'name' => 'Siti Aminah',
        'email' => 'siti@example.com',
        'message' => 'Tertarik diskusi terkait sistem kasir POS.',
    ]);

    $response->assertRedirect();
    expect(ContactMessage::where('email', 'siti@example.com')->exists())->toBeTrue();
});

test('health endpoint confirms database connectivity', function (): void {
    $response = $this->getJson('/api/health');

    $response->assertOk()
        ->assertJson([
            'status' => 'ok',
            'database' => 'connected',
        ]);
});

test('db keep-alive command succeeds', function (): void {
    $this->artisan('db:keep-alive')
        ->assertExitCode(0);
});

test('version endpoint returns semantic version and changelog', function (): void {
    $response = $this->getJson('/api/version');

    $response->assertOk()
        ->assertJsonStructure([
            'version',
            'released_at',
            'changelog',
        ]);
});
