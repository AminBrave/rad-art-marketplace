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
            $table->string('artwork_type', 40)->default('painting_drawing')->after('medium')->index();
            $table->json('specifications')->nullable()->after('artwork_type');
        });
    }

    public function down(): void
    {
        Schema::table('artworks', function (Blueprint $table): void {
            $table->dropIndex(['artwork_type']);
            $table->dropColumn(['artwork_type', 'specifications']);
        });
    }
};
