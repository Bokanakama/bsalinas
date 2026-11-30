---
name: teoria-das-cores
description: Modelos de cores, paletas, contraste, psicologia das cores e dark mode para projetos web. Define regra 60-30-10 e tokens de design.
---

# Color Theory

> Systematic color design -- from strategic color selection to accessible dark mode.

## Scope
Use this skill when: Defining color schemes, building palettes, checking contrasts, designing dark mode, establishing semantic colors, creating design tokens, or auditing existing color concepts.

## Principles
1. Colors Are Communication -- Not Decoration
2. Fewer Colors -- Stronger Impact (2-4 colors for 95% of projects)
3. Contrast Is Mandatory
4. Consistency Across All Channels
5. Color for Function, Not Just Mood

## Rules

### Building a Color Scheme
- DO: Minimal scheme: 1 primary + 1 accent + 3-5 neutral tones
- DO: Create gradations 9-11 steps (50-950)
- DO: Define semantic colors: success (green), warning (orange), error (red), info (blue)
- DON'T: Use more than 5 chromatic colors (excluding neutrals)

### Contrast & Readability
- DO: Normal text (< 24px): at least 4.5:1 (WCAG AA)
- DO: Large text (>= 24px): at least 3:1 (WCAG AA)
- DO: UI components (icons, borders): at least 3:1
- DON'T: Use color as the ONLY differentiator

### Dark Mode
- DO: Design dark mode as independent, not an inversion
- DO: Background: dark gray (#121212 to #1E1E1E), NOT pure black
- DO: Text: #E0E0E0 instead of #FFFFFF
- DON'T: Use saturated bright colors on dark backgrounds

### Design Tokens
- DO: Two-tier: primitive tokens (`--blue-500`) + semantic tokens (`--color-primary`)
- DO: Use exclusively semantic tokens in components
- DON'T: Use HEX values directly in component CSS

## Patterns
- 60-30-10 Rule: 60% dominant (background) + 30% secondary (cards) + 10% accent (CTAs)
- Semantic Color Coding: Green=success, red=error, orange=warning, blue=info

## Checklist
- [ ] Primary + accent + neutrals + semantic colors defined
- [ ] Max. 5 chromatic colors
- [ ] 60-30-10 rule applied
- [ ] All text WCAG AA (4.5:1 normal, 3:1 large)
- [ ] Color never used as only signal
- [ ] Design tokens defined (primitive + semantic)
- [ ] Dark mode as independent scheme
