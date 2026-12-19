# STØY / 26 – Poster site

A one-page, responsive poster site built by our group. Each of us builds one or more sections, and they all live in the same `index.html`. The design follows the example in [`poster/example/`](../example/STOY26_final.html).

## Sections

| # | Section  | Class       | CSS file            | JS file           | Owner   |
|---|----------|-------------|---------------------|-------------------|---------|
| 1 | Hero     | `.hero`     | `css/hero.css`      | –                 |         |
| 2 | Lineup   | `.lineup`   | `css/lineup.css`    | `js/lineup.js`    | Emeline |
| 3 | Tickets  | `.tickets`  | `css/tickets.css`   | `js/tickets.js`   |         |
| 4 | Sponsors | `.sponsors` | `css/sponsors.css`  | `js/sponsors.js`  | Frida   |
| 5 | FAQ      | `.faq`      | `css/faq.css`       | `js/faq.js`       | Kristine|

When you pick a section, add your name to the table above **and** to the comment above your section in `index.html`, like this:

```html
<!-- Section 3 - Tickets (Your Name) -->
```

## Folder structure

```
site/
  index.html          ← the one page – every section lives here
  assets/
    fonts/            ← all fonts (already loaded in base.css)
    images/
  css/
    base.css          ← SHARED – fonts, colour variables, reset, body
    hero.css          ← one file per section
    lineup.css
    tickets.css
    sponsors.css
    faq.css
  js/
    lineup.js         ← one file per section
    tickets.js
    sponsors.js
    faq.js
```

## Where to put your code

- **HTML:** only inside your own `<section>` in `index.html`. Don't change other people's sections.
- **CSS:** only in your own section's file, e.g. `css/tickets.css`.
- **JS:** only in your own section's file, e.g. `js/tickets.js`.

This way we mostly work in separate files, which keeps merge conflicts to a minimum.

## What's already done in `base.css` (you don't need to do this)

You **don't** need to add any of this to your own files:

- **Fonts.** These are already loaded and ready to use with `font-family`:
  - `"Archivo Black"` (weight 400)
  - `"DM Mono"` (weight 400 and 500)
  - `"Oswald"` (weights 300–700)
  - `"Space Grotesk"` (weights 300–700, the default font on `body`)
- **Reset.** `box-sizing: border-box` on everything, plus no margin or padding on `html` and `body`.
- **Body.** Background colour, text colour and default font are set.
- **Colour variables.** Use these instead of writing hex codes:

| Variable        | Colour    | Note                  |
|-----------------|-----------|-----------------------|
| `var(--bg)`     | `#160a12` | Dark background       |
| `var(--orange)` | `#ff7a33` | Orange accent         |
| `var(--green)`  | `#1ecf9a` | Green accent          |
| `var(--white)`  | `#fff2ea` | Warm white text       |
| `var(--card)`   | `#ece7dd` | Light card background |

⚠️ In the example these are called `--cyan` (orange) and `--pink` (green). If you copy CSS from the example, replace them with `--orange` and `--green`.

If you think something should be added to `base.css`, tell the group first, because it affects everyone's sections.

## Rules

### CSS
- **Don't style global elements** like `body`, `html`, `*`, `h1`, `p` or `a` in your own file. Always style through a class.
- **Start your class names with your section name**, e.g. `.tickets__form` or `.faq__item`. This keeps classes from clashing with other sections.
- **Use the colour variables** from `base.css`.
- **Make it responsive.** Test in DevTools with the device toolbar (mobile, tablet and desktop) before you open a PR.

### JavaScript
- The scripts are loaded with `type="module"`. This means each file has its own scope, so your variable names won't clash with anyone else's.
- Check that an element exists before you use it, e.g. `if (element) { ... }`.
- The Hero section has no JS file yet. If you need one, create `js/hero.js` and add a `<script type="module">` tag for it at the bottom of `index.html`.

## How to run the site

Open `index.html` with **Live Server** in VS Code (right-click `index.html` → "Open with Live Server").

⚠️ Double-clicking `index.html` won't work properly. The browser blocks `type="module"` scripts on `file://` addresses, so your JavaScript won't run.

## Git workflow

1. Get the latest version of main:
   ```
   git switch main
   git pull
   ```
2. Create your own branch from main, e.g. `section3-tickets--yourname`:
   ```
   git switch -c section3-tickets--yourname
   ```
3. Build your section, then commit and push often.
4. Open a pull request into `main` and add the rest of the group as reviewers.
5. Someone else in the group reviews and approves before it gets merged.

**Tip:** If main has been updated while you're working, bring the changes into your branch with:
```
git switch main
git pull
git switch your-branch-name
git merge main
```
