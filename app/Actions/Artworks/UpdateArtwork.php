<?php

declare(strict_types=1);

namespace App\Actions\Artworks;

use App\Models\Artwork;
use App\Services\ArtworkImageVariants;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use RuntimeException;
use Throwable;

class UpdateArtwork
{
    public function __construct(private readonly ArtworkImageVariants $imageVariants)
    {
    }

    /** @param array<string, mixed> $attributes */
    public function handle(Artwork $artwork, array $attributes): Artwork
    {
        /** @var array<int, UploadedFile> $images */
        $images = $attributes['images'] ?? [];
        unset($attributes['images']);
        $storedPaths = [];

        try {
            foreach ($images as $image) {
                $path = $image->store('artworks', 'local');
                if (! is_string($path) || $path === '') throw new RuntimeException('An artwork image could not be stored.');
                $storedPaths[] = $path;
            }

            DB::transaction(function () use ($artwork, $attributes, $storedPaths): void {
                $saved = $artwork->update([
                    ...$attributes,
                    'status' => Artwork::STATUS_PENDING_REVIEW,
                    'rejection_note' => null,
                    'reviewed_by' => null,
                    'reviewed_at' => null,
                ]);
                if (! $saved) throw new RuntimeException('The artwork update was not persisted.');

                $nextOrder = (int) $artwork->media()->max('sort_order') + 1;
                foreach ($storedPaths as $index => $path) {
                    $artwork->media()->create(['path' => $path, 'sort_order' => $nextOrder + $index]);
                }
            });
        } catch (Throwable $exception) {
            foreach ($storedPaths as $path) {
                $this->imageVariants->deleteForOriginal($path);
                Storage::disk('local')->delete($path);
            }
            throw $exception;
        }

        foreach ($storedPaths as $path) $this->imageVariants->generate($path);
        return $artwork->refresh()->load('media');
    }
}
