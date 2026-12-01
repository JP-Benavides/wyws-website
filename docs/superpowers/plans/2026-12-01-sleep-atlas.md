# Sleep Around the World Implementation Plan

Use subagent-driven development for the two independent implementation tasks. Astra integrates and reviews the finished atlas.

**Goal**  Build a local, interactive map that lets classmates explore findings from the sleep lecture.

**Architecture**  A static HTML entry point loads a JavaScript application, a reviewed local story collection, a geographic map asset and responsive CSS. The production build bundles local assets for static hosting.

**Design**  [Approved sleep atlas design](../specs/2026-12-01-sleep-atlas-design.md)

### Constraints and review focus

Keep all findings traceable to lecture slides, preserve study populations, label grouped comparisons and keep climate global. Check tightly clustered markers, keyboard operation, empty geographic results, card dismissal and narrow layouts.

### Tasks

- [x] Build the story collection in `src/stories.js` and country geography in `public/world.svg`. Verify each figure against the supplied lecture. Check marker coordinates against the map projection and record map attribution.
- [x] Implement the visual and interactive experience in `index.html`, `src/main.js` and `src/styles.css`. Establish behavioural checks for marker and list synchronisation, filters, global story and dismissal. Inspect mobile and desktop layouts.
- [x] Integrate and independently verify the production build, content, keyboard behaviour, map assets, responsive layouts and local preview.

- [ ] Apply the updated title and map-first layout, then verify the unobstructed opening map and story overlays on desktop and phones.
