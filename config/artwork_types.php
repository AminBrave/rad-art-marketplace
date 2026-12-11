<?php

return [
    'painting_drawing' => [
        'label' => 'artworks.types.paintingDrawing',
        'fields' => [
            ['key' => 'technique', 'label' => 'artworks.specificationFields.technique', 'type' => 'text', 'max' => 120],
            ['key' => 'support', 'label' => 'artworks.specificationFields.support', 'type' => 'text', 'max' => 120],
            ['key' => 'materials', 'label' => 'artworks.specificationFields.materials', 'type' => 'text', 'max' => 240],
            ['key' => 'width_cm', 'label' => 'artworks.specificationFields.widthCm', 'type' => 'number'],
            ['key' => 'height_cm', 'label' => 'artworks.specificationFields.heightCm', 'type' => 'number'],
            ['key' => 'framed', 'label' => 'artworks.specificationFields.framed', 'type' => 'boolean'],
        ],
    ],
    'sculpture_3d' => [
        'label' => 'artworks.types.sculpture3d',
        'fields' => [
            ['key' => 'materials', 'label' => 'artworks.specificationFields.materials', 'type' => 'text', 'max' => 240],
            ['key' => 'technique', 'label' => 'artworks.specificationFields.technique', 'type' => 'text', 'max' => 120],
            ['key' => 'width_cm', 'label' => 'artworks.specificationFields.widthCm', 'type' => 'number'],
            ['key' => 'height_cm', 'label' => 'artworks.specificationFields.heightCm', 'type' => 'number'],
            ['key' => 'depth_cm', 'label' => 'artworks.specificationFields.depthCm', 'type' => 'number'],
            ['key' => 'weight_kg', 'label' => 'artworks.specificationFields.weightKg', 'type' => 'number'],
        ],
    ],
    'photography' => [
        'label' => 'artworks.types.photography',
        'fields' => [
            ['key' => 'process', 'label' => 'artworks.specificationFields.process', 'type' => 'text', 'max' => 120],
            ['key' => 'print_size', 'label' => 'artworks.specificationFields.printSize', 'type' => 'text', 'max' => 120],
            ['key' => 'edition_size', 'label' => 'artworks.specificationFields.editionSize', 'type' => 'integer'],
            ['key' => 'edition_number', 'label' => 'artworks.specificationFields.editionNumber', 'type' => 'integer'],
            ['key' => 'framed', 'label' => 'artworks.specificationFields.framed', 'type' => 'boolean'],
        ],
    ],
    'digital_art' => [
        'label' => 'artworks.types.digitalArt',
        'fields' => [
            ['key' => 'software', 'label' => 'artworks.specificationFields.software', 'type' => 'text', 'max' => 120],
            ['key' => 'file_format', 'label' => 'artworks.specificationFields.fileFormat', 'type' => 'text', 'max' => 40],
            ['key' => 'width_px', 'label' => 'artworks.specificationFields.widthPx', 'type' => 'integer'],
            ['key' => 'height_px', 'label' => 'artworks.specificationFields.heightPx', 'type' => 'integer'],
            ['key' => 'edition_size', 'label' => 'artworks.specificationFields.editionSize', 'type' => 'integer'],
        ],
    ],
    'textile_fiber' => [
        'label' => 'artworks.types.textileFiber',
        'fields' => [
            ['key' => 'technique', 'label' => 'artworks.specificationFields.technique', 'type' => 'text', 'max' => 120],
            ['key' => 'fibers', 'label' => 'artworks.specificationFields.fibers', 'type' => 'text', 'max' => 240],
            ['key' => 'width_cm', 'label' => 'artworks.specificationFields.widthCm', 'type' => 'number'],
            ['key' => 'height_cm', 'label' => 'artworks.specificationFields.heightCm', 'type' => 'number'],
        ],
    ],
    'installation_mixed_media' => [
        'label' => 'artworks.types.installationMixedMedia',
        'fields' => [
            ['key' => 'materials', 'label' => 'artworks.specificationFields.materials', 'type' => 'text', 'max' => 240],
            ['key' => 'site_requirements', 'label' => 'artworks.specificationFields.siteRequirements', 'type' => 'text', 'max' => 500],
            ['key' => 'width_cm', 'label' => 'artworks.specificationFields.widthCm', 'type' => 'number'],
            ['key' => 'height_cm', 'label' => 'artworks.specificationFields.heightCm', 'type' => 'number'],
            ['key' => 'depth_cm', 'label' => 'artworks.specificationFields.depthCm', 'type' => 'number'],
        ],
    ],
];
