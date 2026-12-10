// Five peer-reviewed country studies. Claim-level traceability and scope
// notes are recorded in docs/research/2026-12-10-five-country-studies.md.
const croatiaPopulation = 'Self-reported sleep data from 2,287 students aged 11–18 at 24 Croatian schools with weekly rotating morning and afternoon schedules.';
const spainPopulation = 'A cross-sectional sample of 1,278 adults recruited from six weight-loss clinics in Spain. Participants generally had overweight or obesity; this is not a national estimate.';

export const countryResearchStories = [
  {
    id: 'croatia', location: 'Croatia', region: 'Southeast Europe', topic: 'schedules', lat: 45.1, lon: 15.2,
    headline: 'Afternoon school gave every chronotype more room to sleep',
    metric: '≈9h', metricLabel: 'sleep during afternoon-school weeks across chronotypes',
    context: 'Students alternated weekly between morning and afternoon classes. Evening types slept the least during morning-school weeks, while all chronotype groups slept close to the recommended nine hours during afternoon-school weeks.',
    interpretation: 'The same students faced different time constraints from week to week. The results connect school timing with sleep opportunity, but they rely on self-reported sleep from participating schools.',
    population: croatiaPopulation,
  },
  {
    id: 'spain', location: 'Spain', region: 'Southern Europe', topic: 'family', lat: 40.4, lon: -3.7,
    headline: 'Siestas were common in a Spanish clinical sample',
    metric: '42.4%', metricLabel: 'of participants reported usually taking a siesta',
    context: 'Researchers studied siesta behavior and genetic predisposition in adults recruited from six weight-loss clinics. Just over two in five participants reported usually taking a siesta.',
    interpretation: 'The study shows that siesta behavior was common in this particular Mediterranean clinical sample. It does not estimate how often everyone in Spain naps, and it does not make siestas automatically healthy or unhealthy.',
    population: spainPopulation,
  },
];

export const countryResearchQuestions = [
  { id: 'croatia', country: 'HRV', fact: 'In a study of 2,287 adolescents at 24 schools in this country, students alternated weekly between morning and afternoon classes. During afternoon-school weeks, all chronotypes slept close to nine hours.' },
  { id: 'spain', country: 'ESP', fact: 'In a sample of 1,278 adults recruited from six weight-loss clinics in this country, 42.4% reported usually taking a siesta.' },
  { id: 'brazil-later-start', storyId: 'brazil', findingIndex: 0, country: 'BRA', fact: 'One private high school in this country delayed its start from 7:30 to 8:30 a.m. Students who completed the study woke about 48 minutes later, slept longer, and reported less sleepiness.' },
  { id: 'italy-later-start', storyId: 'italy', findingIndex: 0, country: 'ITA', fact: 'High schools in this country compared 8:00 and 9:40 a.m. starts. The later schedule was associated with better academic performance in two student groups.' },
  { id: 'norway-polar-light', storyId: 'norway', findingIndex: 0, country: 'NOR', fact: 'A population study of 21,083 adults at 69° north in this country found little seasonal change in sleep duration despite polar night and midnight sun.' },
];
