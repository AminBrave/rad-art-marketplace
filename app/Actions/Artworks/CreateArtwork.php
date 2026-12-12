<?php

declare(strict_types=1);

namespace App\Actions\Artworks;

use App\Models\ArtistProfile;
use App\Models\Artwork;
use App\Services\ArtworkImageVariants;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use RuntimeException;
use Throwable;

class CreateArtwork
{
    public function __construct(private readonly ArtworkImageVariants $imageVariants)
    {
    }

    /** @param array<string, mixed> $attributes */
    public function handle(ArtistProfile $profile, array $attributes): Artwork
    {
        /** @var array<int, UploadedFile> $images */
        $images = $attributes['images'] ?? [];
        unset($attributes['images'], $attributes['image']);
        if ($images === []) throw new RuntimeException('At least one artwork image is required.');

        $storedPaths = [];
        try {
            foreach ($images as $image) {
                $path = $image->store('artworks', 'local');
                if (! is_string($path) || $path === '') throw new RuntimeException('An artwork image could not be stored.');
                $storedPaths[] = $path;
            }

            $artwork = DB::transaction(function () use ($profile, $attributes, $storedPaths): Artwork {
                $baseSlug = Str::slug($attributes['title']) ?: 'artwork';
                $artwork = $profile->artworks()->create([
                    ...$attributes,
                    'slug' => $baseSlug.'-'.Str::lower(Str::random(10)),
                    'image_path' => $storedPaths[0],
                    'status' => Artwork::STATUS_PENDING_REVIEW,
                ]);

                foreach (array_slice($storedPaths, 1) as $index => $path) {
                    $artwork->media()->create(['path' => $path, 'sort_order' => $index + 1]);
                }

                return $artwork->load('media');
            });

            foreach ($storedPaths as $path) $this->imageVariants->generate($path);
            return $artwork;
        } catch (Throwable $exception) {
            foreach ($storedPaths as $path) {
                $this->imageVariants->deleteForOriginal($path);
                Storage::disk('local')->delete($path);
            }
            throw $exception;
        }
    }
}
