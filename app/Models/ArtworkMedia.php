<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ArtworkMedia extends Model
{
    protected $table = 'artwork_media';

    protected $fillable = ['path', 'sort_order'];

    public function artwork(): BelongsTo
    {
        return $this->belongsTo(Artwork::class);
    }
}
