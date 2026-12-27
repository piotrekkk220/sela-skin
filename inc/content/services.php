<?php
defined('ABSPATH') || exit();

return [
    'usta' => [
        'label' => 'Usta',
        'title' => 'Modelowanie ust',
        'description' =>
            'Omów z nami kształt, proporcje i efekt, na którym Ci zależy. Na konsultacji dobieramy zakres zabiegu do Twojej anatomii.',
        'items' => ['Wypełnienie ust 0,5 ml', 'Wypełnienie ust 1 ml'],
        'image' => 'usta-720.webp',
        'width' => 720,
        'height' => 1080,
        'alt' => 'Zbliżenie ust w różowym makijażu',
    ],
    'twarz' => [
        'label' => 'Twarz i skóra',
        'title' => 'Zabiegi na twarz i skórę',
        'description' =>
            'Dobieramy zabieg po rozmowie o kondycji skóry i Twoich oczekiwaniach. W ofercie są zabiegi regeneracyjne, modelowanie twarzy i radiofrekwencja mikroigłowa.',
        'items' => ['Radiofrekwencja mikroigłowa', 'Wolumetria Full Face'],
        'image' => 'gabinet-920.webp',
        'width' => 920,
        'height' => 1380,
        'alt' => 'Pielęgnacja twarzy w gabinecie',
    ],
    'cialo' => [
        'label' => 'Ciało i technologie',
        'title' => 'Zabiegi na ciało',
        'description' =>
            'W gabinecie wykonujemy zabiegi z użyciem fali akustycznej. W Booksy znajdziesz dostępne warianty według obszaru zabiegowego.',
        'items' => ['Fala akustyczna', 'Radiofrekwencja'],
        'image' => '',
        'alt' => '',
    ],
    'konsultacje' => [
        'label' => 'Konsultacje',
        'title' => 'Zacznijmy od rozmowy',
        'description' =>
            'Jeśli to Twoja pierwsza wizyta, wybierz konsultację przed zabiegiem. Porozmawiamy o oczekiwaniach, omówimy możliwe opcje i odpowiemy na pytania.',
        'items' => ['Konsultacja przed zabiegiem', 'Konsultacja po zabiegu'],
        'image' => 'portret-1000.webp',
        'width' => 1000,
        'height' => 563,
        'alt' => 'Nakładanie maseczki na twarz',
    ],
];
