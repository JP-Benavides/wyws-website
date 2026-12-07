# Sleep geography game — approved design

One fact, one map pin, one submitted guess per round. Reveal the country, distance and score after submission. Full points inside the country; outside, measure distance to the nearest mapped border. Use the existing country's story for the explanation. Only country-specific facts qualify; regional aggregate and worldwide findings remain in Explore. Shuffle eligible questions without repetition; show a completion state and replay.

## Approaches
The user selected light/cobalt over dark/lime and approved implementation. A slim clue panel sits beside a large interactive map on desktop; mobile puts the clue above the map. Preserve the existing atlas in Explore. No source UI.

## Tokens and guardrails
Space Grotesk headings, DM Sans body. Background #F7F8FA, surface #FFFFFF, text #17202A, secondary #586574, accent #2457E6, border #D8DEE7. Spacing 4/8/12/16/24/32/48px; type 14/16/20/28/40px. Single accent; flat surfaces; restrained 4–8px corners. No gradients, glass, decorative badges or marketing hero cards.

## Done means
Country-border scoring tests, immutable submitted guesses, no repeated questions, completion/replay, loading/error/retry states, keyboard pin placement and visible focus, 44px controls, no overflow at 390px and 1440px. Capture and inspect screenshots at both widths. Run production build, Node tests and JS syntax checks. No TypeScript or configured lint tool currently exists; report that accurately.

## User correction: atlas first
The normal interactive atlas is the home screen. Explore is selected on load; Play is optional. The atlas spans nearly the full viewport width with compact navigation and controls; the map uses most of the viewport height. Preserve story markers, topic filters, climate story and location list. Retain the light/cobalt system.

## Single-question follow-up (supersedes multi-round flow)
The optional game opens on a full-width dimmed map with a centered Play button. Play selects one random existing country-specific fact; a compact clue panel accompanies the map. One locked submission reveals the answer and distance score over the dimmed map with a centered Retry button. Retry resets the pin and score, selects a different question, and starts play immediately. No 12-round progression or cumulative score. Explore remains the default homepage.
