<?php $services = require get_theme_file_path('inc/content/services.php'); ?>
<section class="shell section-pad" id="oferta" data-services aria-labelledby="offer-title">
    <div class="section-top">
        <h2 id="offer-title" data-slide-in="left">Zabiegi</h2>
        <a class="text-link" href="#kontakt" data-demo>Pełna oferta i ceny w Booksy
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
                <rect x="5" y="3" width="14" height="18" rx="2"></rect>
                <path d="M9 8h6M9 12h6m-6 4h4"></path></svg></a>
    </div>
    <div class="service-nav" aria-label="Kategorie zabiegów">
        <?php foreach ($services as $key => $service): ?>
            <a id="tab-<?php echo esc_attr($key); ?>" href="#oferta-<?php echo esc_attr(
    $key,
); ?>" data-service-tab>
                <?php echo esc_html($service['label']); ?>
            </a>
        <?php endforeach; ?>
    </div>
    <?php foreach ($services as $key => $service): ?>
        <div class="service-panel<?php echo $service['image'] ? '' : ' service-panel--no-media'; ?>"
            id="oferta-<?php echo esc_attr($key); ?>" data-service-panel>
            <?php if ($service['image']): ?>
                <figure class="service-media service-media--<?php echo esc_attr($key); ?>">
                    <img src="<?php echo esc_url(
                        get_theme_file_uri('assets/images/' . $service['image']),
                    ); ?>"
                        width="<?php echo (int) $service['width']; ?>" height="<?php echo (int) $service['height']; ?>"
                          alt="<?php echo esc_attr($service['alt']); ?>" loading="lazy" decoding="async">
                </figure>
            <?php endif; ?>
            <div class="service-copy">
                <h3 data-slide-in="right"><?php echo esc_html($service['title']); ?></h3>
                <p data-slide-in="up" data-slide-delay="80"><?php echo esc_html(
                    $service['description'],
                ); ?></p>
                <ul>
                    <?php foreach ($service['items'] as $item): ?>
                        <li><span data-slide-in="right"><?php echo esc_html($item); ?></span></li>
                    <?php endforeach; ?>
                </ul>
                <a class="button" href="#kontakt" data-demo>Sprawdź terminy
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
            </div>
        </div>
    <?php endforeach; ?>
</section>
