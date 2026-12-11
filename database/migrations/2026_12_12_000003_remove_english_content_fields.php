<?php

declare(strict_types=1);

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\DB;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('artist_profiles', function (Blueprint $table): void {
            $table->dropColumn(['display_name_en', 'bio_en', 'city_en']);
        });

        Schema::table('artworks', function (Blueprint $table): void {
            $table->dropColumn(['title_en', 'description_en', 'city_en', 'medium_en', 'dimensions_en']);
        });

        Schema::table('categories', function (Blueprint $table): void {
            $table->dropColumn('name_en');
        });

        Schema::table('curated_collections', function (Blueprint $table): void {
            $table->dropColumn(['title_en', 'intro_en']);
        });

        Schema::table('featured_artist_selections', function (Blueprint $table): void {
            $table->dropColumn('editorial_intro_en');
        });

        DB::table('artworks')->select(['id', 'specifications'])->orderBy('id')->chunkById(200, function ($rows): void {
            foreach ($rows as $row) {
                $specifications = is_array($row->specifications)
                    ? $row->specifications
                    : (json_decode((string) $row->specifications, true) ?: []);
                $specifications = array_filter(
                    $specifications,
                    static fn ($key): bool => ! str_ends_with((string) $key, '_en'),
                    ARRAY_FILTER_USE_KEY
                );
                DB::table('artworks')->where('id', $row->id)->update([
                    'specifications' => json_encode($specifications, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR),
                ]);
            }
        });
    }

    public function down(): void
    {
        Schema::table('artist_profiles', function (Blueprint $table): void {
            $table->string('display_name_en', 120)->nullable();
            $table->text('bio_en')->nullable();
            $table->string('city_en', 120)->nullable();
        });

        Schema::table('artworks', function (Blueprint $table): void {
            $table->string('title_en', 160)->nullable();
            $table->text('description_en')->nullable();
            $table->string('city_en', 120)->nullable();
            $table->string('medium_en', 120)->nullable();
            $table->string('dimensions_en', 120)->nullable();
        });

        Schema::table('categories', fn (Blueprint $table) => $table->string('name_en', 120)->nullable());
        Schema::table('curated_collections', function (Blueprint $table): void {
            $table->string('title_en', 160)->nullable();
            $table->text('intro_en')->nullable();
        });
        Schema::table('featured_artist_selections', fn (Blueprint $table) => $table->string('editorial_intro_en', 500)->nullable());
    }
};
