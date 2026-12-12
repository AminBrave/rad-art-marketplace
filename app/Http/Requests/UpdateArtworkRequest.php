<?php

declare(strict_types=1);

namespace App\Http\Requests;

use App\Models\Artwork;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class UpdateArtworkRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('update', $this->route('artwork')) ?? false;
    }

    protected function prepareForValidation(): void
    {
        if ($this->hasFile('image') && ! $this->hasFile('images')) {
            $this->files->set('images', [$this->file('image')]);
            $this->merge(['replace_primary_image' => true]);
        }
        $artwork = $this->route('artwork');
        $type = $this->input('artwork_type', $artwork instanceof Artwork ? $artwork->artwork_type : null);
        if ($type !== null) $this->merge(['artwork_type' => $type]);
        $specifications = $this->input('specifications');
        if (is_string($specifications)) {
            $decoded = json_decode($specifications, true);
            if (json_last_error() === JSON_ERROR_NONE && is_array($decoded)) {
                $decoded = array_map(static fn ($value) => $value === '' ? null : $value, $decoded);
                $this->merge(['specifications' => $decoded]);
            }
        }
    }

    public function withValidator(Validator $validator): void
    {
        $validator->after(function (Validator $validator): void {
            $artwork = $this->route('artwork');
            if (! $artwork instanceof Artwork) return;
            $incoming = count($this->file('images', []));
            $existing = $this->exists('image_order')
                ? count(array_filter(
                    is_array($this->input('image_order')) ? $this->input('image_order') : [],
                    static fn ($token): bool => is_string($token) && str_starts_with($token, 'existing:'),
                ))
                : 1 + $artwork->media()->count() - ($this->boolean('replace_primary_image') ? 1 : 0);
            if ($existing + $incoming > 5) {
                $validator->errors()->add('images', 'artworks.maximumFiveImages');
            }
            if ($this->exists('image_order')) {
                $expected = ['existing:primary'];
                foreach ($artwork->media()->pluck('id') as $id) $expected[] = 'existing:'.$id;
                foreach (array_keys($this->file('images', [])) as $index) $expected[] = 'new:'.$index;
                $actual = $this->input('image_order');
                $actual = is_array($actual) ? array_map('strval', $actual) : [];
                $newExpected = array_values(array_filter($expected, static fn (string $token): bool => str_starts_with($token, 'new:')));
                $actualNew = array_values(array_filter($actual, static fn (string $token): bool => str_starts_with($token, 'new:')));
                if (count($actual) < 1
                    || count(array_unique($actual)) !== count($actual)
                    || array_diff($actual, $expected) !== []
                    || array_diff($newExpected, $actualNew) !== []
                    || count($actualNew) !== count($newExpected)) {
                    $validator->errors()->add('image_order', 'The gallery order must retain at least one image and include each newly uploaded image exactly once.');
                }
            }
        });
    }

    public function rules(): array
    {
        $types = config('artwork_types', []);
        $artwork = $this->route('artwork');
        $type = $this->input('artwork_type', $artwork instanceof Artwork ? $artwork->artwork_type : null);
        $fields = is_string($type) ? ($types[$type]['fields'] ?? []) : [];
        $allowedSpecificationKeys = [];
        $specificationRules = [];
        foreach ($fields as $field) {
            $key = 'specifications.'.$field['key'];
            $allowedSpecificationKeys[] = $field['key'];
            $specificationRules[$key] = match ($field['type']) {
                'number' => ['nullable', 'numeric', 'min:0', 'max:100000'],
                'integer' => ['nullable', 'integer', 'min:0', 'max:1000000'],
                'boolean' => ['nullable', 'boolean'],
                default => ['nullable', 'string', 'max:'.($field['max'] ?? 240)],
            };
        }

        return [
            'title' => ['required', 'string', 'max:160'],
            'description' => ['nullable', 'string', 'max:3000'],
            'medium' => ['nullable', 'string', 'max:120'],
            'artwork_type' => ['sometimes', 'required', 'string', Rule::in(array_keys($types))],
            'category_id' => ['nullable', 'integer', Rule::exists('categories', 'id')->where('is_active', true)],
            'specifications' => ['sometimes', 'nullable', 'array:'.implode(',', $allowedSpecificationKeys)],
            'dimensions' => ['nullable', 'string', 'max:120'],
            'year' => ['nullable', 'integer', 'min:1000', 'max:'.(now()->year + 1)],
            'price' => ['nullable', 'numeric', 'min:0', 'max:999999999999.99'],
            'availability' => ['required', Rule::in(['available', 'sold', 'not_for_sale'])],
            'image' => ['sometimes', 'image', 'mimes:jpg,jpeg,png,webp', 'dimensions:max_width=6000,max_height=6000', 'max:5120'],
            'replace_primary_image' => ['sometimes', 'boolean'],
            'images' => ['sometimes', 'array', 'max:5'],
            'images.*' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'dimensions:max_width=6000,max_height=6000', 'max:5120'],
            'image_order' => ['sometimes', 'array', 'min:1', 'max:5'],
            'image_order.*' => ['required', 'string', 'max:64'],
        ] + $specificationRules;
    }
}
