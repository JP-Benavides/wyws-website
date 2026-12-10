// Five recent peer-reviewed South American studies. Claim-level traceability
// and scope notes are recorded in docs/research/2026-12-10-south-america-studies.md.
export const southAmericaStories = [
  {
    id: 'argentina', location: 'Argentina', region: 'South America', topic: 'schedules', lat: -34.6, lon: -64.0,
    headline: 'Smartphone use tracked with later and shorter sleep',
    metric: '−22 min', metricLabel: 'actigraphic sleep duration among smartphone users',
    context: 'Researchers followed 100 people in three Indigenous Toba/Qom communities from 2023 to 2025. Smartphone users began sleep 13 minutes later and slept 22 minutes less than non-users. Their dim-light melatonin onset was also 34 minutes later.',
    interpretation: 'The actigraphy and melatonin measurements connect smartphone use with both behavior and circadian timing. This natural experiment describes three Toba/Qom communities during recent digital adoption, not Argentina as a whole.',
    population: '100 participants aged 12–49 from three Indigenous Toba/Qom communities; 8,407 actigraphic sleep events recorded across five campaigns.',
  },
  {
    id: 'chile', location: 'Chile', region: 'South America', topic: 'schedules', lat: -33.4, lon: -71.0,
    headline: 'Clock changes and daylight pulled crash risk in opposite directions',
    metric: '+6%', metricLabel: 'automobile accidents during the first week after the shift into daylight saving time',
    context: 'An analysis of Chilean automobile accidents from 2002–2018 linked sleep disruption at the spring transition with a 6% first-week increase in crashes. After the return to standard time, crashes fell 3.9% during the first week. Across the full daylight-saving regime, added ambient light was associated with a 2.7% reduction in accidents.',
    interpretation: 'The study separates the short-term disruption of changing clocks from the longer-term effect of evening light. The findings come from quasi-experimental policy analysis and should not be reduced to “daylight saving time always raises crashes.”',
    population: 'Chilean automobile-accident records from 2002–2018 analyzed with regression-discontinuity and difference-in-differences methods.',
  },
  {
    id: 'colombia', location: 'Colombia', region: 'South America', topic: 'schedules', lat: 4.6, lon: -74.1,
    headline: 'Noisier neighborhoods were linked with poorer sleep',
    metric: '+13%', metricLabel: 'estimated prevalence of poor sleep quality under high versus low environmental-noise exposure',
    context: 'A 2022 Medellín study compared adults living in areas mapped at 65 dBA or more with residents in areas at 50 dBA or less. The high-noise group had an estimated 13% higher prevalence of poor sleep quality.',
    interpretation: 'The confidence interval ranged from 0.99 to 1.28, so the estimate included the possibility of no difference. This exploratory cross-sectional study supports closer study of environmental noise without proving that noise caused each participant’s poor sleep.',
    population: 'A stratified household sample of 221 adults in Medellín who had lived and slept at the address for at least six months.',
  },
  {
    id: 'peru', location: 'Peru', region: 'South America', topic: 'duration', lat: -9.2, lon: -75.0,
    headline: 'Poor sleep was common among health-sciences students',
    metric: '69.7%', metricLabel: 'of students classified with poor sleep quality',
    context: 'Among 300 nursing and medical students surveyed in early 2024, 59.3% reported insufficient sleep-hygiene knowledge, 51.7% reported low physical activity and 69.7% had poor sleep quality.',
    interpretation: 'Sleep-hygiene knowledge and physical activity together explained 17.9% of the variability in sleep quality. The cross-sectional convenience sample can identify associations, not prove that changing either factor would automatically improve sleep.',
    population: '300 nursing and medical students from one private university in Chiclayo, surveyed online in January and February 2024.',
  },
  {
    id: 'ecuador', location: 'Ecuador', region: 'South America', topic: 'duration', lat: -1.5, lon: -78.5,
    headline: 'Stress and anxiety explained much more than demographics',
    metric: '28.1%', metricLabel: 'additional variance in insomnia severity explained by stress and anxiety',
    context: 'In a 2024 community survey conducted during nationwide electricity blackouts, perceived stress explained 20.7% of the variance in insomnia severity and generalized anxiety explained another 7.4%. Age, sex, employment and socioeconomic level together explained less than 1%.',
    interpretation: 'Stress and anxiety were independent predictors, but the online cross-sectional design cannot establish direction or causation. The unusual blackout period may also have shaped sleep and distress.',
    population: 'An online community sample of 698 Ecuadorian adults with a mean age of 25.6 years during the 2024 electricity blackouts.',
  },
];

export const southAmericaQuestions = [
  { id: 'argentina', country: 'ARG', fact: 'Researchers followed 100 people in three Indigenous communities in this country. Smartphone users began sleep 13 minutes later, slept 22 minutes less, and showed a 34-minute delay in dim-light melatonin onset.' },
  { id: 'chile', country: 'CHL', fact: 'An analysis of automobile accidents from 2002–2018 in this country found a 6% increase during the first week after the transition into daylight saving time.' },
  { id: 'colombia', country: 'COL', fact: 'In one city in this country, adults living in areas mapped at 65 dBA or more had an estimated 13% higher prevalence of poor sleep quality than adults in areas at 50 dBA or less.' },
  { id: 'peru', country: 'PER', fact: 'In a 2024 survey of 300 nursing and medical students at one private university in this country, 69.7% were classified as having poor sleep quality.' },
  { id: 'ecuador', country: 'ECU', fact: 'In a community survey conducted during nationwide electricity blackouts in 2024, stress and anxiety explained 28.1% of additional variance in insomnia severity in this country.' },
];
