<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\PublicArtworkResource;
use App\Models\Artwork;
use App\Models\Category;
use App\Support\PersianSearch;
use App\Services\ArtworkImageVariants;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Symfony\Component\HttpFoundation\StreamedResponse;

class PublicArtworkController extends Controller
{
    private const PUBLIC_SORTS = ['newest', 'oldest', 'title_asc', 'title_desc', 'year_desc', 'year_asc', 'price_asc', 'price_desc'];

    public function types(): JsonResponse
    {
        return response()->json(['data' => collect(config('artwork_types', []))->map(fn (array $type, string $key): array => ['value' => $key, ...$type])->values()]);
    }

    public function categories(): JsonResponse
    {
        return response()->json([
            'data' => Category::query()
                ->where('is_active', true)
                ->orderBy('name')
                ->get(['id', 'name', 'name_en', 'slug']),
        ]);
    }

    public function filters(): JsonResponse
    {
        return response()->json([
            'data' => [
                'mediums' => Artwork::query()
                    ->where('status', Artwork::STATUS_APPROVED)
                    ->whereHas('artistProfile', fn ($artist) => $artist->where('is_public', true))
                    ->whereNotNull('medium')
                    ->where('medium', '<>', '')
                    ->distinct()
                    ->orderBy('medium')
                    ->pluck('medium'),
                'availability' => [
                    ['value' => 'available', 'label' => 'قابل استعلام', 'label_en' => 'Available'],
                    ['value' => 'sold', 'label' => 'فروخته‌شده', 'label_en' => 'Sold'],
                    ['value' => 'not_for_sale', 'label' => 'برای فروش ارائه نشده', 'label_en' => 'Not for sale'],
                ],
                'sorts' => [
                    ['value' => 'newest', 'label' => 'جدیدترین', 'label_en' => 'Newest'],
                    ['value' => 'oldest', 'label' => 'قدیمی‌ترین', 'label_en' => 'Oldest'],
                    ['value' => 'year_desc', 'label' => 'سال خلق: جدید به قدیم', 'label_en' => 'Year: newest first'],
                    ['value' => 'year_asc', 'label' => 'سال خلق: قدیم به جدید', 'label_en' => 'Year: oldest first'],
                    ['value' => 'title_asc', 'label' => 'عنوان: الف تا ی', 'label_en' => 'Title: A to Z'],
                    ['value' => 'title_desc', 'label' => 'عنوان: ی تا الف', 'label_en' => 'Title: Z to A'],
                    ['value' => 'price_asc', 'label' => 'قیمت: کم به زیاد', 'label_en' => 'Price: low to high'],
                    ['value' => 'price_desc', 'label' => 'قیمت: زیاد به کم', 'label_en' => 'Price: high to low']
                ],
            ],
        ]);
    }

    public function index(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'q' => ['sometimes', 'nullable', 'string', 'max:160'],
            'category' => ['sometimes', 'nullable', 'string', 'max:160'],
            'medium' => ['sometimes', 'nullable', 'string', 'max:120'],
            'availability' => ['sometimes', 'nullable', Rule::in(['available', 'sold', 'not_for_sale'])],
            'sort' => ['sometimes', 'nullable', Rule::in(self::PUBLIC_SORTS)],
            'per_page' => ['sometimes', 'integer', 'min:1', 'max:24'],
            'page' => ['sometimes', 'integer', 'min:1'],
        ]);

        $perPage = min(max((int) ($validated['per_page'] ?? 12), 1), 24);
        $sort = $validated['sort'] ?? 'newest';

        $query = Artwork::query()
            ->where('status', Artwork::STATUS_APPROVED)
            ->whereHas('artistProfile', fn ($artist) => $artist->where('is_public', true))
            ->with(['category', 'artistProfile', 'media'])
            ->withCount(['likes', 'comments'])
            ->when($request->user(), fn ($query) => $query->withExists(['likes as liked_by_me' => fn ($likes) => $likes->where('user_id', $request->user()->id)]))
            ->when(! empty($validated['q']), function ($query) use ($validated): void {
                $term = $validated['q'];
                $query->where(function ($nested) use ($term): void {
                    PersianSearch::whereLike($nested, 'title', $term);
                    PersianSearch::whereLike($nested, 'title_en', $term, 'or');
                    PersianSearch::whereLike($nested, 'description', $term, 'or');
                    PersianSearch::whereLike($nested, 'description_en', $term, 'or');
                    PersianSearch::whereLike($nested, 'city', $term, 'or');
                    PersianSearch::whereLike($nested, 'city_en', $term, 'or');
                    PersianSearch::whereLike($nested, 'medium', $term, 'or');
                    $nested->orWhereHas(
                        'artistProfile',
                        function ($artist) use ($term): void {
                            $artist->where(function ($nestedArtist) use ($term): void {
                                PersianSearch::whereLike($nestedArtist, 'display_name', $term);
                                PersianSearch::whereLike($nestedArtist, 'display_name_en', $term, 'or');
                            });
                        },
                    );
                });
            })
            ->when(! empty($validated['category']), fn ($query) => $query->whereHas(
                'category',
                fn ($category) => $category->where('slug', $validated['category'])->where('is_active', true),
            ))
            ->when(! empty($validated['medium']), fn ($query) => $query->where('medium', $validated['medium']))
            ->when(! empty($validated['availability']), fn ($query) => $query->where('availability', $validated['availability']));

        match ($sort) {
            'oldest' => $query->orderBy('created_at')->orderBy('id'),
            'title_asc' => $query->orderBy('title')->orderBy('id'),
            'title_desc' => $query->orderByDesc('title')->orderByDesc('id'),
            'year_desc' => $query->orderByRaw('year IS NULL')->orderByDesc('year')->orderByDesc('id'),
            'year_asc' => $query->orderByRaw('year IS NULL')->orderBy('year')->orderBy('id'),
            'price_asc' => $query->orderByRaw('price IS NULL')->orderBy('price')->orderBy('id'),
            'price_desc' => $query->orderByRaw('price IS NULL')->orderByDesc('price')->orderByDesc('id'),
            default => $query->latest()->orderByDesc('id'),
        };

        $artworks = $query->paginate($perPage)
            ->through(fn (Artwork $artwork): array => (new PublicArtworkResource($artwork))->resolve());

        return response()->json($artworks);
    }

    public function show(Request $request, Artwork $artwork): JsonResponse
    {
        $this->authorize('view', $artwork);
        $artwork->load(['category', 'artistProfile', 'media'])->loadCount(['likes', 'comments']);
        $artwork->setAttribute('liked_by_me', $request->user()
            ? $artwork->likes()->where('user_id', $request->user()->id)->exists()
            : false);

        $related = Artwork::query()
            ->where('status', Artwork::STATUS_APPROVED)
            ->whereHas('artistProfile', fn ($artist) => $artist->where('is_public', true))
            ->where('id', '<>', $artwork->id)
            ->where(function ($query) use ($artwork): void {
                $query->where('category_id', $artwork->category_id)
                    ->orWhere('artist_profile_id', $artwork->artist_profile_id);
            })
            ->with(['category', 'artistProfile'])
            ->withCount(['likes', 'comments'])
            ->when($request->user(), fn ($query) => $query->withExists(['likes as liked_by_me' => fn ($likes) => $likes->where('user_id', $request->user()->id)]))
            ->orderByRaw('category_id = ? DESC', [$artwork->category_id])
            ->latest()
            ->limit(4)
            ->get()
            ->map(fn (Artwork $item): array => (new PublicArtworkResource($item))->resolve())
            ->values();

        return response()->json([
            'data' => [
                ...(new PublicArtworkResource($artwork))->resolve(),
                'related_artworks' => $related,
            ],
        ]);
    }

    public function image(Request $request, Artwork $artwork, ArtworkImageVariants $variants): StreamedResponse
    {
        $this->authorize('view', $artwork);

        $disk = Storage::disk('local');
        $imagePath = (string) $artwork->image_path;
        if ($request->filled('media_id')) {
            $media = $artwork->media()->whereKey($request->integer('media_id'))->firstOrFail();
            $imagePath = (string) $media->path;
        }
        abort_unless($disk->exists($imagePath), 404);

        $variantPath = $variants->pathFor($imagePath, (string) $request->query('variant', ''));
        $responsePath = $variantPath !== null && $disk->exists($variantPath) ? $variantPath : $imagePath;

        return $disk->response($responsePath, null, [
            'Cache-Control' => 'private, max-age=60',
            'X-Content-Type-Options' => 'nosniff',
        ]);
    }
}
