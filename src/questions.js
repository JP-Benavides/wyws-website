import { researchQuestions } from './research-stories.js';
import { countryResearchQuestions } from './country-research-stories.js';
import { southAmericaQuestions } from './south-america-stories.js';
import { substanceQuestions } from './substance-stories.js';

export const questions = [
  { id: 'japan', country: 'JPN', fact: 'At 7 hours and 14 minutes, people here had the shortest reported sleep time in a comparison of 14 countries.' },
  { id: 'australia', country: 'AUS', fact: 'People here reported 8 hours and 31 minutes of sleep — the longest time in a comparison of 14 countries.' },
  { id: 'sweden', country: 'SWE', fact: 'People here reported 8 hours and 6 minutes of sleep, just three minutes above neighboring Norway.' },
  { id: 'poland', country: 'POL', fact: 'At 8 hours and 28 minutes, people here had the second-longest reported sleep time — three minutes behind Australia.' },
  { id: 'bangladesh', country: 'BGD', fact: 'At a study site in this country, 43.9% of older women reported poor sleep quality, compared with 23.6% of older men.' },
  { id: 'brazil', country: 'BRA', fact: 'In a survey across several countries, 11.4% of respondents here were classified as “very sleepy,” with another 22.1% in the “sleepy” category.' },
  { id: 'canada', country: 'CAN', fact: 'People here reported 8 hours and 18 minutes of sleep — three minutes less than in Mexico and six minutes more than in Germany.' },
  { id: 'ghana', country: 'GHA', fact: 'At a study site in this country, 11.1% of older women and 8.3% of older men reported poor sleep quality.' },
  { id: 'mexico', country: 'MEX', fact: 'Reported sleep time here was 8 hours and 21 minutes, sitting between the figures for Canada and the United Kingdom.' },
  { id: 'new-zealand', country: 'NZL', fact: 'Parents here reported about 13.3 hours of total sleep for their infants and toddlers — the highest figure in the survey.' },
  { id: 'norway', country: 'NOR', fact: 'People here reported 8 hours and 3 minutes of sleep, just three minutes below neighboring Sweden.' },
  { id: 'south-africa', country: 'ZAF', fact: 'At a study site in this country, 31.3% of older women and 27.2% of older men reported poor sleep quality.' },
  { id: 'united-kingdom', country: 'GBR', fact: 'One school here moved its start time from 8:50 a.m. to 10 a.m. for two years. By the second year, absences were below the national average.' },
  { id: 'united-states', country: 'USA', fact: 'A study of 10,123 adolescents in this country linked brighter outdoor lighting with later bedtimes. Teens in the darkest areas reported the longest weeknight sleep.' },
  ...researchQuestions,
  ...countryResearchQuestions,
  ...southAmericaQuestions,
  ...substanceQuestions,
];
