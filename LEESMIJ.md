# Portfolio Nando van Lunteren

Een eigen portfoliowebsite van gewone HTML- en CSS-bestanden. Er is niets om te installeren.

## Bekijken
Open `index.html` met een dubbelklik in je browser.

## Hoe de site in elkaar zit
| Map / bestand | Wat staat erin |
|---|---|
| `index.html` | Startpagina |
| `wie-ben-ik/` | Sportmoment, beweeggeschiedenis, CV |
| `jaar-1/`, `jaar-2/` | Alles van je oude Webnode-site, teksten letterlijk overgenomen |
| `jaar-3/` | Het nieuwe jaar, met een pagina per onderdeel uit de studiehandleiding |
| `assets/site.css` | Alle kleuren, lettertypes en opmaak. Bovenaan staan de kleuren: pas die aan om de stijl te veranderen |
| `assets/site.js` | Het menu (lijst `NAV` bovenaan), aftellen naar de deadline en het staafdiagram |
| `assets/img/` | Afbeeldingen |
| `documenten/` | Zet hier je bewijsstukken als PDF |

## Jaar 3 invullen
- Oranje **Nog invullen**-blokken bevatten de vragen uit de studiehandleiding. Vervang zo'n blok (`<div class="invul">…</div>`) door je eigen tekst, bijvoorbeeld `<p>…</p>`.
- Staafdiagram: vul in `jaar-3/staafdiagram.html` de cijfers in bij `"scores"`. `null` betekent nog niet ingevuld.
- SWOT: vervang een `<li class="leeg">Nog invullen</li>` door `<li><strong>Jouw punt</strong> korte uitleg</li>`.
- Checklist afvinken: in `jaar-3/index.html` wordt `<li>` dan `<li class="gedaan">`.

## Nieuwe pagina toevoegen
1. Kopieer een bestaande pagina in dezelfde map en pas titel en tekst aan.
2. Zet de pagina in de lijst `NAV` in `assets/site.js`. Dan staat hij in het menu en bij vorige/volgende.

## Online zetten
De site werkt op elke gratis statische host, zoals GitHub Pages, Netlify of Cloudflare Pages: upload de hele map.
