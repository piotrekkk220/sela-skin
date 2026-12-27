# Sela Skin

A clinic concept with a treatment directory and an interactive before-and-after comparison.

## Live demo

[Open the public demo](https://selaskin.zevoristudio.pl/) · [Screenshots](#screenshots)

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

[Demo homepage](https://selaskin.zevoristudio.pl/) · 27 December 2026

### Google PageSpeed Insights

| Report | Performance | Accessibility | Best practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| [Mobile](https://pagespeed.web.dev/analysis/https-selaskin-zevoristudio-pl/crx3zh87sydf5miy6t5xvx?form_factor=mobile) | 100 | 100 | 100 | 100 |
| [Desktop](https://pagespeed.web.dev/analysis/https-selaskin-zevoristudio-pl/crx3zh87sydf5miy6t5xvx?form_factor=desktop) | 100 | 100 | 100 | 100 |

### Lighthouse CLI 13.9.1

| Device | Performance | Accessibility | Best practices | SEO | LCP | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile | 82 | 100 | 100 | 100 | 2.5 s | 0 |
| Desktop | 98 | 100 | 100 | 100 | 0.5 s | 0.011 |

Each tool measured the public homepage separately, one site at a time. These lab scores can vary with the test environment and network conditions.

## Installation

Start with a local WordPress installation. Place the theme files under `wp-content/themes` and activate the theme after setup. Use the folder `sela-skin`. No additional plugin is required. Populate the treatment list in `inc/content/services.php`. Booking is disabled in this demo.

The repository excludes the database, user uploads, credentials and site configuration. See [MEDIA.txt](MEDIA.txt) for media omitted from this source package. Supply licensed replacements at those paths to reproduce the populated demo.

## Manual check

Navigate the tabs with the keyboard, adjust the divider and scroll to the contact map.

## Author

[Piotr Okonek](https://github.com/piotrekkk220)
