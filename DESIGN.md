# Design Skill File: carter-portfolio.fyi

Read this file before editing any template or stylesheet in this repo. It is
the design spec every coding agent follows on every edit, so the layout stays
consistent after the conversion pass ends.

Source: Google Material Design 3, adaptive layout spec only (window size
classes, spacing, grid margins and gutters, type roles). Material colors,
components, and shapes are NOT adopted. The Phoenix fire palette (obsidian,
fire orange, ember, flame red) and the Inter typeface are Carter's brand and
do not change. The hero phoenix sizing (about 95 percent of the screen, set by
Carter's eye on Dec 21, 2026) is locked and is not a spacing decision.

Where this file and the existing site disagree, the existing approved look
wins. This file describes the scale; it does not license a visual redesign.

## Spacing scale (Material 3, 4dp base)

All padding, margin, gap, and inset values come from this scale. Tailwind's
default spacing scale already steps in 4px; use the named steps, never an
arbitrary pixel value, for spacing.

| Token (Tailwind step) | Value | Typical use |
| --- | --- | --- |
| 1 | 4px | Tightest insets, icon nudges |
| 2 | 8px | Label to field, chip padding |
| 3 | 12px | Compact card padding |
| 4 | 16px | Default card padding, page margin (compact) |
| 5 | 20px | Card padding on small screens |
| 6 | 24px | Card padding, grid gutter (medium and up) |
| 8 | 32px | Section inner gaps |
| 10 | 40px | Large gaps between groups |
| 12 | 48px | Minimum touch target, section padding (small) |
| 16 | 64px | Section padding (phone) |
| 21 | 84px | Resume sheet mobile offset (added step, see tailwind.config.js) |
| 24 | 96px | Section padding (desktop) |
| 32 | 128px | Section padding (large desktop) |
| 48 | 192px | Section padding (widest) |

CSS variables: `--space-1` through `--space-48` in `frontend/src/styles.css`
mirror this table for use outside Tailwind classes.

## Grid spec per screen size (Material 3 window size classes)

| Window class | Width | Columns | Page margin | Gutter |
| --- | --- | --- | --- | --- |
| Compact | 0 to 599px | 4 | 16px | 16px |
| Medium | 600 to 839px | 8 | 24px | 24px |
| Expanded | 840 to 1199px | 12 | 32px | 24px |
| Large | 1200px and up | 12 | 32px | 24px |

The site's `.section-spacing` class (16px phone, 48px small, 96px large page
padding) is the approved implementation of page margin for full-bleed
sections and stays as is; the table above governs new contained layouts and
grids. CSS variables: `--grid-margin-compact`, `--grid-gutter-compact`,
`--grid-margin-medium`, `--grid-gutter-medium`, `--grid-margin-expanded`,
`--grid-gutter-expanded` in `frontend/src/styles.css`.

## Type scale

The fluid type tokens already in `frontend/src/styles.css` win; they map to
Material 3 roles like this:

| Site token | CSS variable | Material 3 role | Value |
| --- | --- | --- | --- |
| fluid-h1 | `--fs-h1` | Display | clamp(1.75rem, 5vw, 4rem) |
| fluid-h2 | `--fs-h2` | Headline | clamp(1.5rem, 4vw, 3rem) |
| fluid-h3 | `--fs-h3` | Title / headline small | clamp(1.25rem, 3vw, 2.25rem) |
| fluid-p | `--fs-p` | Body | clamp(1rem, 1.2vw, 1.25rem) |
| fluid-label | `--fs-label` | Label large | clamp(0.7rem, 0.4vw + 0.5rem, 0.9rem) |
| text-label-sm | `--fs-label-sm` | Label small | 11px |
| text-tiny | `--fs-tiny` | Micro label (below M3 minimum, Carter's) | 10px |

Rules: never use `text-[Npx]`. Use the fluid classes for headings and body,
and `text-tiny` or `text-label-sm` for the small uppercase labels.

## Corner radius scale

| Tailwind class | Value | Use |
| --- | --- | --- |
| rounded-3xl | 24px (1.5rem) | Small cards, chips rows |
| rounded-4xl | 32px (2rem) | Cards, chatbot panel |
| rounded-5xl | 40px (2.5rem) | Premium cards |
| rounded-6xl | 48px (3rem) | Large panels, image frames |
| rounded-7xl | 56px (3.5rem) | Inner image frame |
| rounded-8xl | 64px (4rem) | Largest frames |
| rounded-card-inner | 44.8px (2.8rem) | Image nested inside a rounded-6xl frame |

Never use `rounded-[Nrem]`. The 4xl to 8xl steps and card-inner are defined
in `frontend/tailwind.config.js`.

## Letter tracking scale (uppercase labels)

| Tailwind class | Value |
| --- | --- |
| tracking-label-sm | 0.2em |
| tracking-label | 0.3em |
| tracking-label-md | 0.35em |
| tracking-label-lg | 0.4em |
| tracking-label-xl | 0.5em |

Never use `tracking-[Nem]`.

## Touch targets

New interactive elements: 48px minimum height and width (Material 3),
written as `min-h-12` / `min-w-12`. Existing 44px targets (`min-h-11`) shipped
before this spec and stay; do not shrink anything below 44px.

## Connect bar mirror (checked Dec 22, 2026)

The Connect components are shared with the Phoenix business repo, and
Carter's gardening rule (AGENTS.md in both repos) requires a Connect change
in one repo to mirror into the other in the same pass.

On Dec 22, 2026 the business repo's Fluent 2 branch snapped its navbar
Connect pill right padding from 22px to 24px (pr-6) and its mobile menu
Connect button right padding from 26px to 24px (pr-6). Checked here the
same day, at 360px and desktop widths:

- This repo's desktop navbar Connect button already uses px-6, so its
  right padding is already 24px. It matches the business end state.
- This repo's mobile menu Connect button is a different construction: a
  symmetric full width button at px-12 (48px each side). It has no
  asymmetric right padding to snap, and the business value does not
  transfer. Do not force pr-6 onto it.
- The footer Connect pill (.cbar-pill) is the shared component; its
  padding, 0.55rem calc(0.9rem + 13px) 0.55rem 0.9rem, is identical in
  both repos and was not changed by the business branch.

Result: the mirror is verified complete with no code change in this repo.
If the business Connect buttons change again, re-check these three spots
before assuming a change is needed here.

## Deliberate exceptions (not spacing, do not normalize)

These arbitrary values are functional or decorative geometry, not layout
spacing, and they stay as written:

- Decorative glow and blur sizes: `w-[500px]`, `h-[700px]`, `blur-[100px]`
  and similar. They size light effects, not layout.
- Projects preview iframe: `w-[1280px] h-[800px]`. It renders a real site at
  desktop size and scales it down; the numbers are the point.
- Chatbot panel: `sm:w-[420px]` and its calc-based height. Panel sizing, not
  page layout.
- Navbar hamburger geometry: `top-[9px]` line offsets. Icon construction.
- Profile photo inline style `object-position: center 46%` in About. That is
  the photo's focal point, chosen for that image.
- `max-w-[500px]` on the profile photo. Image sizing, not layout.

## Rules for every future edit

1. Spacing, type size, radius, and tracking come from the tables above.
   If a value is not on a scale, pick the nearest scale value or ask.
2. Brand colors and fonts never change as part of a spacing edit.
3. One component per commit for normalization work, with a build and a
   phone-size visual check before the commit is called done.
4. If a scale change would visibly move an approved element (hero, profile
   photo, resume sheet), stop and flag it instead of forcing it.
