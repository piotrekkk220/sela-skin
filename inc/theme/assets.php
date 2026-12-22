<?php
defined('ABSPATH') || exit();

add_action('wp_enqueue_scripts', static function () {
    $version = static fn($file) => filemtime(get_theme_file_path('assets/' . $file));
    $url = get_theme_file_uri('assets') . '/';
    $defer = ['strategy' => 'defer', 'in_footer' => true];
    wp_enqueue_style('leaflet', $url . 'vendor/leaflet/leaflet.css', [], '1.9.4');
    wp_enqueue_style('sela-skin', $url . 'css/site.css', [], $version('css/site.css'));
    wp_enqueue_script('sela-skin-demo', $url . 'js/demo.js', [], $version('js/demo.js'), $defer);
    if (!is_front_page()) {
        return;
    }
    wp_enqueue_script('leaflet', $url . 'vendor/leaflet/leaflet.js', [], '1.9.4', $defer);
    wp_enqueue_script(
        'sela-skin-map',
        $url . 'js/contact-map.js',
        ['leaflet'],
        $version('js/contact-map.js'),
        $defer,
    );
    wp_enqueue_script('sela-skin', $url . 'js/main.js', [], $version('js/main.js'), $defer);
});
