<?php

declare(strict_types=1);

namespace App\Http\Requests;

use App\Models\Artwork;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreArtworkRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('create', Artwork::class) ?? false;
    }

    protected function prepareForValidation(): void
    {
        if ($this->hasFile('image') && ! $this->hasFile('images')) {
            $this->files->set('images', [$this->file('image')]);
        }
        $this->merge(['artwork_type' => $this->input('artwork_type') ?: 'painting_drawing']);
        $specifications = $this->input('specifications');
        if (is_string($specifications)) {
            $decoded = json_decode($specifications, true);
            if (json_last_error() === JSON_ERROR_NONE && is_array($decoded)) {
                $decoded = array_map(static fn ($value) => $value === '' ? null : $value, $decoded);
                $this->merge(['specifications' => $decoded]);
            }
        }
    }

    public function rules(): array
    {
        $types = config('artwork_types', []);
        $type = $this->input('artwork_type', 'painting_drawing');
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
            if (($field['translatable'] ?? false) === true) {
                $allowedSpecificationKeys[] = $field['key'].'_en';
                $specificationRules[$key.'_en'] = ['nullable', 'string', 'max:'.($field['max'] ?? 240)];
            }
        }

        return [
            'title' => ['required', 'string', 'max:160'],
            'title_en' => ['nullable', 'string', 'max:160'],
            'description' => ['nullable', 'string', 'max:3000'],
            'description_en' => ['nullable', 'string', 'max:3000'],
            'city' => ['nullable', 'string', 'max:120'],
            'city_en' => ['nullable', 'string', 'max:120'],
            'medium' => ['nullable', 'string', 'max:120'],
            'medium_en' => ['nullable', 'string', 'max:120'],
            'artwork_type' => ['required', 'string', Rule::in(array_keys($types))],
            'category_id' => ['nullable', 'integer', Rule::exists('categories', 'id')->where('is_active', true)],
            'specifications' => ['nullable', 'array:'.implode(',', $allowedSpecificationKeys)],
            'dimensions' => ['nullable', 'string', 'max:120'],
            'dimensions_en' => ['nullable', 'string', 'max:120'],
            'year' => ['nullable', 'integer', 'min:1000', 'max:'.(now()->year + 1)],
            'price' => ['nullable', 'numeric', 'min:0', 'max:999999999999.99'],
            'availability' => ['required', Rule::in(['available', 'sold', 'not_for_sale'])],
            'image' => ['sometimes', 'image', 'mimes:jpg,jpeg,png,webp', 'dimensions:max_width=6000,max_height=6000', 'max:5120'],
            'images' => ['required', 'array', 'min:1', 'max:5'],
            'images.*' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'dimensions:max_width=6000,max_height=6000', 'max:5120'],
        ] + $specificationRules;
    }
}
