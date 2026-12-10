# Wearable study content notes

Source: Willoughby, A. R., Alikhani, I., Karsikas, M., Chua, X. Y., and Chee, M. W. L. (2023). *Country differences in nocturnal sleep variability: Observations from a large-scale, long-term sleep wearable study*. Sleep Medicine 110, 155–165. https://doi.org/10.1016/j.sleep.2023.08.010

Read the supplied 11-page PDF; rendered and inspected the title and Figures 2–7. No PDF is redistributed with the site.

## Scope
The paper includes 226,187 adult Oura users and 54,769,523 nights, 4 January 2021–2 January 2022 (Methods, printed p. 157 / PDF p. 3). Measures use the primary sleep episode, excluding naps. Users are not representative of national populations; wearable ownership and use introduce selection differences. Study results are associations, not demonstrated causes. COVID restrictions may have affected the recording period (limitations, printed p. 163 / PDF p. 9).

## Added stories and questions
- Finland: Figure 7C (printed p. 161 / PDF p. 7) gives unadjusted mean weekend sleep extension 24.43 min for Finland and 18.70 min for Japan. Explicitly label these as unadjusted sample means; do not conflate with the model estimates in Figure 4. Section 3.4 and Figure 7B support longer weekday sleep in the Finnish sample.
- Slovakia: Section 3.1 (printed p. 158 / PDF p. 4), confirmed in Figure 3, gives the highest model-estimated weekday sleep efficiency, 87.37%, versus Japan's 84.16%. Efficiency = total sleep time / time in bed.
- India: Figure 4 (printed p. 159 / PDF p. 5) orders countries by weekend sleep extension; India has the lowest point estimate. Discussion (printed p. 161 / PDF p. 7) names India, Thailand and UAE as showing the least extension. Do not invent a precise minute estimate from the bars.
- UAE: Methods Section 2.3 (printed p. 157 / PDF p. 3) specifies Thursday/Friday weekend nights for UAE, Friday/Saturday elsewhere, and the weekend change at the start of 2022. Discussion supports little weekend extension; label the calendar as historical.
- Ireland: Figure 2 (printed p. 158 / PDF p. 4) places Ireland first in model-estimated weekday sleep duration. Describe the highest point estimate, not statistical superiority over each other country. No minute value read from the axis.
- South Korea: Figure 5 (printed p. 160 / PDF p. 6) shows the highest point estimate of weekday total-sleep-time variability, followed by Japan. Variability is standard deviation across 4–5 weekday nights, then averaged across weeks (Methods, PDF p. 3); it is not a country-wide range or mean sleep duration.

The six new stories and questions reuse existing rendering, topic filters, pin placement, and border scoring. Original slide-derived stories remain intact. The atlas now contains 21 locations; the single-question game draws from 18 eligible facts. The footer keeps two compact publication-title credits.

## Verification
Nine unit tests, JavaScript syntax checks, production build and diff whitespace checks pass. Production browser checks passed at 1440×1000 and 390×844, with no page errors or horizontal overflow. For each of the six additions, checked its location-list story, study-population wording, selection as a game question, revealed answer, and 5,000-point score for an inland pin. The footer DOI link was checked in the DOM. Existing single-question Play/Retry, Explore filters, climate story and failed-map retry checks also pass.
