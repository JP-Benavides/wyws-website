# Sleep Around the World

## Intent
Create a frontend-only final assignment that helps classmates explore how sleep varies around the world and how culture, family life, schedules, inequality, and climate relate to it. The lecture PDF is the content source.

## Chosen approach
The user chose a clickable world map with illuminated dots that reveal fact cards. A rotating globe was considered but would make finding and comparing locations harder. A list-only presentation would lose the geographic exploration central to the assignment.

## Experience
A compact header names the project “Sleep Around the World.” A warm charcoal world map fills most of the opening screen on desktop and phones. Muted country boundaries establish geography, and softly glowing dots identify available stories. The initial view keeps the map unobstructed.

Clicking or keyboard-activating a dot selects it and reveals a dismissible overlay card on desktop and a compact story sheet on mobile. Each card presents a paraphrased finding, a short explanation of why it matters, and the study population where known. Its source link leads to the relevant slide numbers and study references in Sources. The selected dot stays visibly highlighted. Visitors can dismiss the card or choose another dot.

A compact, accessible location list provides an alternative to targeting dots. Topic filters cover sleep duration, family and culture, schedules and inequality, and climate. Resetting the filter restores all locations. The Sources section identifies every story’s lecture and study references and explains that the project summarizes the lecture and that associations do not establish causation.

## Content boundaries
Use only findings supported by the supplied 26-slide PDF. Do not invent customs, explanations, citations, or country-specific statistics. Preserve dates and study populations rather than presenting older findings as current national estimates.

Country stories can include sleep-duration comparisons from slide 5, older-adult sleep-quality comparisons from slide 15, and US-focused inequality and artificial-light findings from slides 6–8. Include sufficient locations across the map to invite exploration, but do not fill gaps with unsupported facts.

For the infant/toddler survey (slides 17–20), distinguish country-level total sleep figures from grouped comparisons. Label grouped findings as regional study comparisons, even when opened from a participating country's marker. Explain the sample of parents of 29,287 infants and toddlers. Room-sharing in slide 20 is not bed-sharing; slides 21–22 discuss bed-sharing separately.

Climate findings (slides 23–25) belong in a clearly labeled global story, accessible through a separate global-topic control. Map geography does not imply a country-specific heat effect. The review covers 36 studies; distinguish the geographic distribution of studies from the strength of effects.

## Builder decisions
Use a lightweight static frontend with locally stored content and map assets. No backend, authentication, API keys, or runtime data service. Prefer a simple Vite application and SVG map, with a static build suitable for ordinary hosting. Keep geographic asset attribution separate from lecture references. Deployment is outside this design; first deliver and verify the local project.

Use amber illuminated story markers on a warm charcoal canvas with muted stone land. Light cream story cards hold dark reading text. A serif display title and sans-serif body keep the map and its evidence easy to read. Motion is subtle and respects reduced-motion preferences.

## Accessibility and responsive behavior
Markers are keyboard reachable, have descriptive accessible names, and offer visible focus. The location list offers larger targets and avoids dependence on precise map interaction. Filters expose selection state; selected cards have semantic headings. Narrow screens retain a readable geographic scale, compact topic controls, access to the entire map, and a dismissible story sheet. Avoid horizontal page overflow. Color is not the only indicator of selection.

## Completion checks
Verify marker and location-list selection, filters and empty states, card dismissal, global content, keyboard navigation, reduced motion, and mobile layout. Check every displayed numerical claim against the lecture, and confirm slide references. Run the production build and inspect desktop and mobile browser views. Document any unavailable verification.

## Non-goals
No live sleep tracking, medical advice, accounts, backend, external sleep research, or invented facts for every country. No 3D globe.
