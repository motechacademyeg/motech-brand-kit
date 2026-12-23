# Mo Tech Brand Kit

Type your project name and get a readable colour palette, an SVG monogram, and CSS variables ready to copy.

**[Live demo](https://motechacademyeg.github.io/motech-brand-kit/)** — or download the repo and open `index.html`.

---

## The problem

The first thing you do for any new project is pick colours. Most people pick one they like and then discover
it is unreadable on white, or inconsistent with the rest of the page. Palette generators give you a pretty set
with no contrast numbers, or ask you to sign up before you can download the CSS.

This tool derives the palette from your project name (same name = same palette, always), tells you each colour's
contrast on white and on black with a WCAG grade, and exports the SVG monogram and the CSS.

## What it does

- **Deterministic palette from the name**: name + industry → primary, secondary, accent and five neutrals.
- **Real contrast numbers**: WCAG ratio for every colour on white and black, graded AAA / AA / insufficient.
- **SVG monogram**: the first two letters of the name (Arabic or English) on the primary colour, downloadable.
- **CSS variables**: a ready `:root` block to copy, with the right text colour on the primary.
- **Industries**: tech, food, health, education, finance, creative, retail — each tunes saturation and lightness.

## Usage

1. Type the project name and pick the industry.
2. Read the contrast numbers: a colour graded "insufficient" on white is a background, not text.
3. Copy the CSS or download the monogram.

## Tests

```bash
node --test
```

15 tests on Node's built-in runner: deterministic generation from the same name, different palettes for different names,
the industry's effect, HSL and HEX conversion, **contrast maths (white on black = 21, same colour = 1)**, WCAG grading,
picking the right text colour, the per-colour contrast report, monograms for Arabic and English, and the CSS and SVG output.

## Project layout

```
index.html     UI
app.js         Wiring, rendering, copy and download
brand.js       Generation: hash, HSL, contrast, monogram, CSS
brand.test.js  Tests
```

## Honest notes

- **A palette is a starting point, not a brand**: it gives consistent, readable colours, but a real identity needs
  design work (logo, type, usage). This saves the first step and gives you numbers to argue with.
- **Contrast is measured against pure white and #111**, not your actual backgrounds. If yours differ, measure them.
- **No manual colour editing**: the palette derives from the name. If you need full control, this is not the tool.
- **The monogram is lettering, not a drawn logo**: clean enough to use as a placeholder, not a replacement for a designer.

## License

MIT.

## Contributing

Issues are welcome. Run `node --test` before a pull request.

**All tools in one place:** [Mo Tech tools hub](https://motechacademyeg.github.io/motech-tools/)

---

Part of the [Mo Tech tools program](https://github.com/motechacademyeg) — free, open-source tools for Arabic content.

**العربية:** [README.md](README.md)
