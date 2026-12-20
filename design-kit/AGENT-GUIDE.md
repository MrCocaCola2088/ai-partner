# AI Partner website implementation guide

## Goal

Build a responsive consulting website for AI Partner using the supplied design kit. Use index.html as a visual reference and adapt its structure to the target repository's framework. Preserve the target app's existing functionality and conventions.

## Visual direction

Use an editorial, premium consulting aesthetic with dark navy backgrounds, white text, restrained cyan accents and electric blue illustrations. The supplied reference informs the visual hierarchy. Use original branding and copy. Avoid third-party logos.

## Design system

Import or translate the custom properties in theme.css into the target project's styling system. Keep colors centralized. Use Georgia or a similar serif for large editorial headlines and a clean sans-serif for navigation and body copy. Use square or minimally rounded surfaces, generous spacing and thin separators.

## Homepage

1. Add a compact brand header with links to capabilities, insights and contact.
2. Create a large editorial hero with a short positioning statement and one primary action.
3. Place a featured perspective beside two smaller insights on desktop. Stack them on narrow screens.
4. Add a light-background capabilities section with three illustrated cards.
5. Finish with a contact section and simple footer.

## Artwork

Use assets/strategy.svg, innovation.svg, operations.svg and signals.svg. Preserve their aspect ratios and crop with object-fit: cover where needed. These are original abstract illustrations. Provide meaningful alternative text for informative images and empty alt text for decorative duplicates.

## Integration

Inspect the target repository before editing. Reuse its existing routing and component patterns. Extract reusable header, feature card and capability card components where useful. Connect calls to action to real destinations. Replace sample copy and the placeholder email address with approved content.

## Acceptance checks

- Verify the homepage at mobile, tablet and desktop widths.
- Confirm no horizontal overflow and that text remains legible over artwork.
- Ensure keyboard navigation and visible focus states work.
- Respect reduced-motion preferences.
- Run the repository's build and relevant tests.
