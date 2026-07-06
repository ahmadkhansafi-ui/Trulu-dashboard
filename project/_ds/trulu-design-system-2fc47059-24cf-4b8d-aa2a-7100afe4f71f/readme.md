# Trulu Design System

**Trulu** is an AI-first, all-in-one HR & payroll app — payroll, PTO, onboarding, performance and attendance in one place. The product is **pre-launch**; most current output is **social media** designed to build awareness and a waitlist.

This system exists to make Trulu's social posts (and any future product UI) consistently bright, friendly, playful and unmistakably on-brand.

## Sources
- `uploads/10.png` — the official Trulu logo (wordmark + swoosh), provided by the user.
- Written **social media design brief** (provided in-chat): voice, palette, formats, tone.
- No codebase, Figma, or live product was provided. UI primitives and post templates here are built from the brief + logo.

---

## Content fundamentals
**Voice: playful.** Educational but fun-loving, catchy, a little funny. The goal is to *stop the scroll and make people smile* — make HR feel light, never corporate or dull.

- **Person:** speaks to "you" / the team; Trulu is "we". Warm and human.
- **Casing:** sentence case everywhere except wide-tracked UPPERCASE eyebrows/badges. Headlines are short and punchy, often ending on a confident period — like the logo's `.`
- **Length:** headlines are 2–7 words. Subtext is one tight, plain-English line. Never a wall of text.
- **Humor:** relatable HR pain → Trulu fixes it. e.g. *"Can you re-send your PTO request?" Never again.* / *HR, but make it actually fun.* / *Payroll that runs itself.*
- **Pre-launch framing:** posts say **"Coming soon"** and invite a waitlist. **No hard sell.** Lead with value and a smile, not a pitch.
- **Emoji:** used sparingly if at all — the brand's "fun" comes from color, confetti and copy, not emoji spam. Prefer confetti shapes and the `→` arrow over emoji.
- **Handle:** `@trytrulu`.

**Good examples:** "Payday, sorted." · "1 tap. Not 1 week of emails." · "The all-in-one HR app is almost here."

---

## Visual foundations
**Vibe:** bright, friendly, energetic, a little funny. Bold and eye-catching, lots of white space — bold but never cluttered.

- **Colors** (see `tokens/colors.css`):
  - **Anchors:** Trulu blue `#1B9CD8`, Trulu cyan `#29ABE2`.
  - **Bright accents (use generously — they make posts pop):** coral `#FF6B5C`, amber `#FFB020`, green `#18C29C`, purple `#7B6CF6`, pink `#FF5DA2`.
  - **Neutrals:** ink `#15171A` for text, white surfaces, light grey sunk surfaces.
- **Backgrounds:** either clean **white** or a cheerful **Trulu-blue gradient** (`--grad-brand`). Both get **confetti** — colorful dots, rings, pills and `+` shapes scattered for energy.
- **Type:** clean, bold sans-serif. **Plus Jakarta Sans** (display & body). Headlines are 800 weight, tight tracking (`-0.03em`), line-height ~0.98. Eyebrows are 700, UPPERCASE, `+0.08em`. *(See font note below.)*
- **Spacing:** 4px base unit; generous safe-area padding on canvases (88px square / 96px story). White space is a feature.
- **Corners:** friendly and round — cards `32px`, buttons & badges are full **pills** (`999px`).
- **Shadows:** soft and **blue-tinted** (never harsh black); coral-tinted "pop" shadow for hero CTAs.
- **Motion:** light and bouncy — `--ease-bounce` for press/hover scale; quick fades. Confetti is static (no distracting loops on content).
- **Hover/press:** buttons lift/scale slightly on hover, gentle press-down. Accent CTAs may use the pop shadow.
- **Imagery tone:** the brand reads cool/bright (cyan→blue), warmed by the bright accents. No grain, no moody photography. Color and shape carry the energy.
- **One word, one accent:** headlines often color a single key word with the post's accent for punch.

---

## Iconography
Trulu has **no proprietary icon set**. The visual "icon" language is:
- **Confetti shapes** — dots, rings, short pills, and bold `+` marks (see the `Confetti` component). These are the signature decorative motif.
- **Unicode arrow `→`** on CTAs (e.g. "Join the waitlist →").
- The **logo swoosh** as the singular brand mark.

For any *functional* UI icons (settings, calendar, etc. in future product work), use **[Lucide](https://lucide.dev)** via CDN — clean, rounded, 2px stroke, which matches the friendly geometry. **Flagged substitution:** Lucide is a recommendation, not a provided brand set; confirm before using in production.

Emoji: avoid as a system. The fun comes from color + confetti + copy.

---

## Font note (action needed)
No brand font files were provided. This system uses **Plus Jakarta Sans** (Google Fonts) as a close match to the rounded, geometric, bold wordmark. **If Trulu has an official typeface, send the files** and we'll swap `@font-face` / the `--font-*` tokens in `tokens/typography.css`.

---

## Index / manifest
**Root**
- `styles.css` — global entry point (consumers link this). `@import`s the tokens below.
- `readme.md` — this guide.
- `SKILL.md` — Agent-Skill front matter for use in Claude Code.

**Tokens** (`tokens/`)
- `colors.css` · `typography.css` · `spacing.css` · `effects.css` (radii, shadows, motion).

**Components** (`components/`) — reusable React primitives, exported under `window.TruluDesignSystem_2fc470`.
- `brand/` — `Logo`, `Confetti`
- `core/` — `Button`, `Badge`, `Eyebrow`

**UI kits** (`ui_kits/`)
- `social/` — Social Posts kit: `SquarePost` (1:1) + `StoryPost` (9:16), interactive gallery in `index.html`.

**Templates** (`templates/`) — fill-in-the-blank starting points (Design Components).
- `feed-post/` — Feed Post (1:1, 1080×1080)
- `story-post/` — Story Post (9:16, 1080×1920)

**Assets** (`assets/`)
- `logo/trulu-logo.png` (full color, transparent bg) · `logo/trulu-logo-white.png` (knockout for gradients/dark).

**Specimen cards** (`guidelines/cards/`) — populate the Design System tab (Colors, Type, Spacing, Brand).
