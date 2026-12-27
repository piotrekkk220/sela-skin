# Sela Skin

A clinic concept with a treatment directory and an interactive before-and-after comparison.

## Live demo

[Open the public demo](https://zevoristudio.pl/realizacje/studio-rys/) · [Screenshots](#screenshots)

Try the treatment tabs and drag the comparison handle.

## Technologies

WordPress · PHP · JavaScript · CSS

## Features

- Keyboard-accessible treatment tabs
- Image comparison slider with spoken percentage values
- Contact section with a map

## Technical challenge

One [service array](inc/content/services.php) generates both the tabs and their panels. The [interaction script](assets/js/main.js) pairs them using ARIA attributes and recalculates the slider label as its position changes.

## Screenshots

| Desktop | Mobile |
| --- | --- |
| ![Sela Skin desktop](docs/desktop.jpg) | <img src="docs/mobile.jpg" width="220" alt="Sela Skin mobile"> |

## Technical SEO

The [metadata module](inc/seo/metadata.php) generates a Polish title and description, a canonical URL, an Open Graph preview and JSON-LD. The sitemap lists the treatment directory at its single public URL.

Indexing is enabled by default and respects WordPress reading settings. For a public demo with fictional details, disable indexing in **Appearance → Customize → Site Identity**. Check the robots tag and `/wp-sitemap.xml` after switching modes.

## Performance

Lighthouse 13.9.1 · 27 December 2026 · [Public demo](https://zevoristudio.pl/realizacje/studio-rys/)

| Device | Performance | Accessibility | Best practices | SEO | LCP | CLS | PageSpeed performance |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile | 96 | 100 | 100 | 66 | 2.2 s | 0 | [98/100](https://pagespeed.web.dev/analysis/https-zevoristudio-pl-realizacje-studio-rys/t6853lvvayxhn0ylyn6ywl?form_factor=mobile) |
| Desktop | 99 | 100 | 100 | 66 | 0.8 s | 0.011 | [100/100](https://pagespeed.web.dev/analysis/https-zevoristudio-pl-realizacje-studio-rys/t6853lvvayxhn0ylyn6ywl?form_factor=desktop) |

The last column links to separate Google PageSpeed Insights lab runs. All other columns come from one Lighthouse CLI run per device profile. The demo uses `noindex`, which affects the SEO score. These measurements describe the demo homepage and can vary between runs.

## Installation

Start with a local WordPress installation. Place the theme files under `wp-content/themes` and activate the theme after setup. Use the folder `sela-skin`. No additional plugin is required. Populate the treatment list in `inc/content/services.php`. Booking is disabled in this demo.

The repository excludes the database, user uploads, credentials and site configuration. See [MEDIA.txt](MEDIA.txt) for media omitted from this source package. Supply licensed replacements at those paths to reproduce the populated demo.

## Manual check

Navigate the tabs with the keyboard, adjust the divider and scroll to the contact map.

## Author

[Piotr Okonek](https://github.com/piotrekkk220)
