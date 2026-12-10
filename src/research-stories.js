// Willoughby et al. (2023), Sleep Medicine 110, 155–165.
// DOI: 10.1016/j.sleep.2023.08.010. Figure/page traceability is recorded
// in docs/research/2026-12-10-wearable-study.md.
const population = 'Adult Oura Ring users; data from 4 January 2021 to 2 January 2022. The full study included 226,187 users across 35 countries. These are wearable-user findings, not national averages; naps were not included.';

export const researchStories = [
  {
    id: 'finland', location: 'Finland', region: 'Northern Europe', topic: 'schedules', lat: 64, lon: 26,
    headline: 'Weekend sleep grew more than in the Japanese sample',
    metric: '≈24 min', metricLabel: 'mean weekend sleep extension in the Finnish sample',
    context: 'In the 2021 Oura data, Finnish users averaged 24.43 minutes more sleep on weekend nights than on weekdays, compared with 18.70 minutes in the Japanese sample. These are the unadjusted sample means shown in the paper’s direct comparison.',
    interpretation: 'Finnish users slept longer on weekdays too. More weekend sleep does not, by itself, establish who accumulated the greatest sleep debt during the week.',
    population,
  },
  {
    id: 'slovakia', location: 'Slovakia', region: 'Central Europe', topic: 'duration', lat: 48.7, lon: 19.5,
    headline: 'The highest estimated weekday sleep efficiency',
    metric: '87.37%', metricLabel: 'model-estimated weekday sleep efficiency among users',
    context: 'Slovakia had the highest estimated weekday sleep efficiency in the 35-country Oura study, at 87.37%. Japan had the lowest estimate, at 84.16%. The recordings covered 2021.',
    interpretation: 'Sleep efficiency is the share of time in bed spent asleep. It is a different measure from sleep duration, and this comparison does not mean every user in one country slept better than every user elsewhere.',
    population,
  },
  {
    id: 'india', location: 'India', region: 'South Asia', topic: 'schedules', lat: 22, lon: 79,
    headline: 'Very little extra sleep on weekend nights',
    metric: 'Smallest increase', metricLabel: 'point estimate for weekend sleep extension in the comparison',
    context: 'India had the smallest estimated weekend increase in sleep duration in the study’s 35-country comparison of 2021 Oura data. Thailand and the United Arab Emirates also showed relatively little weekend sleep extension.',
    interpretation: 'The study defined weekends by the calendar, rather than each person’s actual work schedule. Little extra weekend sleep cannot tell us whether someone needed less recovery or had less opportunity to sleep.',
    population,
  },
  {
    id: 'united-arab-emirates', location: 'United Arab Emirates', region: 'Middle East', topic: 'schedules', lat: 24, lon: 54,
    headline: 'The weekend definition changed with the country',
    metric: 'Thu–Fri', metricLabel: 'nights counted as weekends for the 2021 analysis',
    context: 'For the United Arab Emirates, researchers treated Thursday and Friday nights as weekend nights. For the other countries, they used Friday and Saturday nights. UAE users were also among those with the least extra sleep on weekends.',
    interpretation: 'A country’s calendar matters when comparing workday and weekend sleep. This definition reflects the study period; the UAE changed its weekend at the start of 2022.',
    population,
  },
  {
    id: 'ireland', location: 'Ireland', region: 'Northern Europe', topic: 'duration', lat: 53.2, lon: -8,
    headline: 'The longest estimated weekday sleep in this sample',
    metric: 'Longest estimate', metricLabel: 'weekday sleep duration in the 35-country comparison',
    context: 'Ireland had the highest point estimate for weekday sleep duration in the paper’s comparison of Oura users across 35 countries. The observations cover 2021 and focus on each user’s main sleep episode.',
    interpretation: 'This ranking describes one wearable-user sample, not the sleep of an entire country. It also uses a different population and measurement method from the lecture’s sleep-duration comparison.',
    population,
  },
  {
    id: 'south-korea', location: 'South Korea', region: 'East Asia', topic: 'duration', lat: 36, lon: 128,
    headline: 'Weekday sleep duration varied the most',
    metric: 'Most variable', metricLabel: 'point estimate for weekday sleep-duration variability',
    context: 'South Korea had the highest estimated variability in weekday sleep duration in the 35-country Oura study of 2021 recordings. Japan had the next-highest estimate. The measure tracks how much sleep duration changed between weekdays.',
    interpretation: 'Variability is not the same as average sleep duration. Two people can average the same number of hours while one has a much less consistent schedule.',
    population,
  },
];

export const researchQuestions = [
  { id: 'finland', country: 'FIN', fact: 'In a study of 2021 Oura recordings, users in this Northern European country averaged about 24 extra minutes of sleep on weekend nights, compared with about 19 in Japan.' },
  { id: 'slovakia', country: 'SVK', fact: 'This Central European country had the highest estimated weekday sleep efficiency in a 35-country study of 2021 Oura recordings: 87.37% of time in bed was spent asleep.' },
  { id: 'india', country: 'IND', fact: 'This South Asian country had the smallest estimated increase in sleep duration on weekend nights in a 35-country study of 2021 Oura recordings.' },
  { id: 'united-arab-emirates', country: 'ARE', fact: 'For this Gulf country, a study of 2021 Oura recordings counted Thursday and Friday nights as the weekend. Its users were also among those with the least extra weekend sleep.' },
  { id: 'ireland', country: 'IRL', fact: 'This island country in Northern Europe had the highest estimated weekday sleep duration in a 35-country comparison of 2021 Oura recordings.' },
  { id: 'south-korea', country: 'KOR', fact: 'This East Asian country had the highest estimated night-to-night variability in weekday sleep duration in a 35-country study of 2021 Oura recordings, followed by Japan.' },
];
