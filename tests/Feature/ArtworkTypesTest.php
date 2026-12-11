<?php

declare(strict_types=1);

namespace Tests\Feature;

use Tests\TestCase;

class ArtworkTypesTest extends TestCase
{
    public function test_artwork_type_catalogue_exposes_supported_types_and_field_definitions(): void
    {
        $response = $this->getJson('/api/v1/artwork-types');

        $response->assertOk()
            ->assertJsonCount(8, 'data')
            ->assertJsonPath('data.0.value', 'painting_drawing');

        $types = collect($response->json('data'))->keyBy('value');

        $this->assertContains('width_cm', collect($types['sculpture_3d']['fields'])->pluck('key')->all());
        $this->assertContains('edition_size', collect($types['photography']['fields'])->pluck('key')->all());
        $this->assertContains('software', collect($types['digital_art']['fields'])->pluck('key')->all());
        $this->assertContains('script_style', collect($types['calligraphy']['fields'])->pluck('key')->all());
        $this->assertContains('installation_requirements', collect($types['other']['fields'])->pluck('key')->all());
        foreach ($types as $type) $this->assertGreaterThanOrEqual(10, count($type['fields']));
    }
}
