# Obsidian Detailing

A self-initiated automotive website concept for a fictional studio. No real commissions, reviews or affiliations are implied.

## Preview

Open [index.html](index.html) in a modern browser with JavaScript enabled. To preview over HTTP, run the following command from the extracted project root and open [the local website](http://127.0.0.1:8080/). Stop the server with Control+C.

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

## GitHub Pages

[Open the live demo](https://killsteishin-sudo.github.io/-obsidian-detailing/)

GitHub Pages serves the root of the main branch. The site uses relative asset paths and requires no build step or backend.

## Implementation

- Semantic HTML, native disclosures, modal dialogs and a range input keep the core controls keyboard-accessible. Client-side JavaScript manages local state, which is sufficient for the single-page demo.
- CSS Grid and Flexbox handle layout. The hero uses Manrope and a system italic serif. The gallery uses proportional crops and individual CSS exposure adjustments. Reduced-motion preferences disable animated transitions.
- Edit the services array in [studio.js](studio.js) to change service names, project labels, descriptions and base prices. Image suffixes 0–3 match that array. The initial hero is a separate photograph.
- Vehicle multipliers are option values in [index.html](index.html). Coupe uses 1, sedan 1.1 and SUV 1.25. Each amount is rounded to a whole US dollar before summing. A service link replaces the current selection. The calculator supports multiple treatments.
- [style.css](style.css) contains the design system and responsive rules. The header collapses at 900 px and the gallery switches to one column at 700 px. [mark.svg](mark.svg) is the original brand symbol.

## Demo limits

Use sample information such as Alex Parker, alex@example.com and Porsche 911. Choose today or a future date. The preview shows a local summary only. No data is submitted or deliberately stored. The selected fields remain in memory while the page is open. There is no availability check, email, CRM, payment or confirmed reservation. Prices are illustrative. The native date picker follows browser and OS settings.

The gallery contains concept studies using licensed automotive photos. The comparison simulates haze over one photograph and is labeled on screen. The photos are not evidence of work delivered by a real studio.

## Creative references

The direction draws on the use of light and pacing in [Motorskin](https://lonch.digital/cases/motorskin), the relationship between photography and service navigation in [Urbanity](https://spaceystudios.com.au/projects/urbanity-detailing-website), the service hierarchy in [Redline](https://macroblu.com/redline-detailing/) and the mobile journey described in [Garage 180](https://www.behance.net/gallery/242842611/Garage-180-Car-Detailing-Website). No reference artwork was reproduced.

[Photography and font credits](CREDITS.md)
