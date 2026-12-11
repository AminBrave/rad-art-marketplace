<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('artworks', function (Blueprint $table): void {
            $table->foreignId('category_id')->nullable()->change();
        });

        Schema::create('artwork_media', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('artwork_id')->constrained()->cascadeOnDelete();
            $table->string('path');
            $table->unsignedTinyInteger('sort_order')->default(0);
            $table->timestamps();
            $table->index(['artwork_id', 'sort_order']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('artwork_media');

        Schema::table('artworks', function (Blueprint $table): void {
            $table->foreignId('category_id')->nullable(false)->change();
        });
    }
};
