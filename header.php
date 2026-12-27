<!doctype html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <?php wp_head(); ?>
</head>
<body <?php body_class('demo'); ?>>
<?php wp_body_open(); ?>
<a class="skip-link" href="#tresc">Przejdź do treści</a>
<header class="site-header" id="start">
    <div class="shell header-layout">
        <a class="wordmark" href="<?php echo esc_url(
            home_url('/'),
        ); ?>" aria-label="Sela Skin, strona główna">
            <span>Sela Skin</span><small>Opole</small>
        </a>
        <nav class="desktop-nav" aria-label="Menu główne">
            <a href="#oferta">Zabiegi</a>
            <a href="#efekty">Inspiracje</a>
            <a href="#gabinet">O nas</a>
            <a href="#szkolenia">Szkolenia</a>
            <a href="#kontakt">Kontakt</a>
        </nav>
        <a class="button button--header" href="#kontakt" data-demo><span>Umów w </span>Booksy
            <svg
                class="link-icon"
                aria-hidden="true"
                focusable="false"
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
            >
                <rect x="3.5" y="5.5" width="17" height="15" rx="1.5"></rect>
                <path d="M7.5 3.5v4m9-4v4M3.5 10h17m-11 5.2 1.8 1.8 3.6-3.6"></path></svg></a>
        <details class="mobile-nav">
            <summary>Menu <span aria-hidden="true"></span></summary>
            <nav aria-label="Menu główne">
                <a href="#oferta">Zabiegi</a>
                <a href="#efekty">Inspiracje</a>
                <a href="#gabinet">O nas</a>
                <a href="#szkolenia">Szkolenia</a>
                <a href="#kontakt">Kontakt</a>
            </nav>
        </details>
    </div>
</header>
