<?php
defined('ABSPATH') || exit();

// Leave metadata and sitemap generation to an active SEO plugin.
function sela_skin_external_seo(): bool {
    return defined('WPSEO_VERSION') || defined('RANK_MATH_VERSION')
        || defined('AIOSEO_VERSION') || defined('SEOPRESS_VERSION');
}

function sela_skin_indexable_demo(): bool {
    return (bool) apply_filters('sela_skin_indexable_demo', (bool) get_theme_mod('sela_skin_public_demo', true));
}

function sela_skin_routes(): array {
    return [home_url('/')];
}

// This landing site serves its public routes from the front-page template only.
add_filter('wp_sitemaps_add_provider', static function ($provider, $name) {
    if (!sela_skin_external_seo() && in_array($name, ['users', 'taxonomies', 'posts'], true)) {
        return false;
    }
    return $provider;
}, 10, 2);

add_action('wp_sitemaps_init', static function ($server) {
    if (sela_skin_external_seo() || !$server->sitemaps_enabled() || !sela_skin_indexable_demo()) {
        return;
    }
    $server->registry->add_provider('showcase', new class extends WP_Sitemaps_Provider {
        public function __construct() {
            $this->name = 'showcase';
            $this->object_type = 'showcase';
        }

        public function get_url_list($page_num, $object_subtype = '') {
            if ((int) $page_num !== 1 || $object_subtype !== '') {
                return [];
            }
            return array_map(static fn($url) => ['loc' => $url], sela_skin_routes());
        }

        public function get_max_num_pages($object_subtype = '') {
            return $object_subtype === '' ? 1 : 0;
        }
    });
});

add_filter('wp_robots', static function (array $robots): array {
    if (!sela_skin_indexable_demo() || is_single('hello-world') || is_page('sample-page') || is_search() || is_404()) {
        unset($robots['index']);
        return wp_robots_no_robots($robots);
    }
    return $robots;
});

add_filter('wp_sitemaps_enabled', static function ($enabled) {
    return $enabled && sela_skin_indexable_demo();
});

add_action('wp', static function () {
    if (is_front_page() && !sela_skin_external_seo()) {
        remove_action('wp_head', 'rel_canonical');
    }
});

add_action('wp_head', static function () {
    if (!is_front_page() || is_404() || is_search() || sela_skin_external_seo()) {
        return;
    }
    $brand = 'Sela Skin';
    $language = 'pl-PL';
    $title = wp_get_document_title();
    $description = 'Zobacz katalog zabiegów na twarz, usta i ciało oraz informacje o pierwszej wizycie. Projekt demonstracyjny gabinetu Sela Skin w Opolu.';
    $preview = 'assets/images/pielegnacja.jpg';
    $image = get_theme_file_uri(is_readable(get_theme_file_path($preview)) ? $preview : 'docs/desktop.jpg');
    $url = home_url('/');
    printf("<link rel=\"canonical\" href=\"%s\">\n", esc_url($url));
    $properties = [
        'og:url' => $url,
        'og:site_name' => $brand,
        'og:image' => $image,
        'og:image:alt' => $title,
    ];
    printf('<meta name="description" content="%s">' . PHP_EOL, esc_attr($description));
    $properties += [
        'og:type' => 'website',
        'og:locale' => 'pl_PL',
        'og:title' => $title,
        'og:description' => $description,
    ];
    foreach ($properties as $key => $value) {
        printf("<meta property=\"%s\" content=\"%s\">\n", esc_attr($key), esc_attr($value));
    }
    foreach (['card' => 'summary_large_image', 'title' => $title, 'description' => $description, 'image' => $image] as $key => $value) {
        printf("<meta name=\"twitter:%s\" content=\"%s\">\n", esc_attr($key), esc_attr($value));
    }
    $site_id = home_url('/') . '#website';
    $schema = [
        '@context' => 'https://schema.org',
        '@graph' => [
            ['@type' => 'WebSite', '@id' => $site_id, 'url' => home_url('/'), 'name' => $brand],
            [
                '@type' => 'WebPage',
                '@id' => $url . '#webpage',
                'url' => $url,
                'name' => $title,
                'description' => $description,
                'image' => $image,
                'inLanguage' => $language,
                'isPartOf' => ['@id' => $site_id],
            ],
        ],
    ];
    printf(
        "<script type=\"application/ld+json\">%s</script>\n",
        wp_json_encode($schema, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG)
    );
}, 6);

add_filter('pre_get_document_title', static function ($title) {
    return is_front_page() ? 'Sela Skin – kosmetologia w Opolu | Demo' : $title;
});

add_filter('language_attributes', static function ($attributes) {
    return preg_replace('/\blang="[^"]*"/', 'lang="pl-PL"', $attributes);
});

add_action('customize_register', static function ($customizer) {
    $customizer->add_setting('sela_skin_public_demo', [
        'default' => true,
        'sanitize_callback' => 'wp_validate_boolean',
    ]);
    $customizer->add_control('sela_skin_public_demo', [
        'section' => 'title_tagline',
        'type' => 'checkbox',
        'label' => 'Zezwól na indeksowanie strony i generowanie mapy XML',
        'description' => 'Wyłącz, aby ukryć wersję demonstracyjną przed wyszukiwarkami. Ustawienia czytania WordPressa nadal obowiązują.',
    ]);
});
