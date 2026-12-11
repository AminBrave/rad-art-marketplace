<?php

declare(strict_types=1);

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasColumn('artworks', 'city')) {
            Schema::table('artworks', function (Blueprint $table): void {
                $table->dropColumn('city');
            });
        }
    }

    public function down(): void
    {
        if (! Schema::hasColumn('artworks', 'city')) {
            Schema::table('artworks', function (Blueprint $table): void {
                $table->string('city', 120)->nullable();
            });
        }
    }
};
