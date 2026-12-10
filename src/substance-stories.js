// Recent energy-drink study. Claim-level traceability and scope notes are
// recorded in docs/research/2026-12-10-caffeine-alcohol.md.
export const substanceStories = [
  {
    id: 'iceland', location: 'Iceland', region: 'Northern Europe', topic: 'substances', lat: 64.96, lon: -19.02,
    headline: 'Energy-drink timing tracked with shorter sleep',
    metric: '57%', metricLabel: 'of surveyed adolescents reported consuming energy drinks',
    context: 'Among students aged 17–18, energy-drink consumers were more likely to report sleeping six hours or less. Short sleep was especially common among students who consumed energy drinks after 3 p.m.',
    interpretation: 'The results connect both consumption and timing with reported sleep duration. The cross-sectional questionnaire cannot prove that energy drinks caused short sleep, and the 171 participants do not represent every Icelandic adolescent.',
    population: 'An online questionnaire completed by 171 Icelandic students aged 17–18 (64 boys and 107 girls).',
  },
];

export const substanceQuestions = [
  { id: 'iceland', country: 'ISL', fact: 'In a study of 171 students aged 17–18 in this country, 57% reported consuming energy drinks. Consumers, especially those drinking them after 3 p.m., were more likely to report six hours of sleep or less.' },
];
