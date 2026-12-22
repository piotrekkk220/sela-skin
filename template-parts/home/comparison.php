<section class="comparison section-pad" id="efekty" aria-labelledby="comparison-title">
    <div class="shell comparison-layout">
        <div class="comparison-copy">
            <h2 id="comparison-title" data-slide-in="left">Przed <em>i po.</em></h2>
            <h3 data-slide-in="up">Porównanie stylizacji</h3>
            <p id="comparison-description" data-slide-in="up" data-slide-delay="70">
                Zdjęcia wygenerowane do prezentacji. Przesuń suwak, aby porównać dwa warianty makijażu.
            </p>
            <a class="text-link" href="#kontakt" data-demo>Zobacz portfolio w Booksy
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
                    <rect x="3" y="4" width="18" height="16" rx="2"></rect>
                    <circle cx="8.5" cy="9" r="1.5"></circle>
                    <path d="m3 17 4-4 3 3 5-5 6 6"></path></svg></a>
        </div>
        <div class="comparison-frame" data-comparison>
            <img
                class="comparison-after"
                src="<?php echo esc_url(get_theme_file_uri('assets')); ?>/images/full-face-po.jpg"
                width="603"
                height="1206"
                alt="Twarz w makijażu"
                loading="lazy"
            />
            <img
                class="comparison-before"
                src="<?php echo esc_url(get_theme_file_uri('assets')); ?>/images/full-face-przed.jpg"
                width="603"
                height="1206"
                alt="Twarz bez makijażu"
                loading="lazy"
            />
            <span class="compare-label compare-label--before" aria-hidden="true">Przed</span>
            <span class="compare-label compare-label--after" aria-hidden="true">Po</span>
            <span class="compare-line" aria-hidden="true"><span>↔</span></span>
            <input
                class="compare-range"
                type="range"
                min="0"
                max="100"
                value="50"
                aria-label="Porównaj zdjęcia przed zabiegiem i po nim"
                aria-describedby="comparison-description"
                hidden
            />
        </div>
    </div>
</section>
