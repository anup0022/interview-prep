import { faangQuestions } from './faang';
import { majorTech1Questions } from './majorTech1';
import { majorTech2Questions } from './majorTech2';
import { fintechQuestions } from './fintech';

export const allCompanyQuestions = [
  ...faangQuestions,
  ...majorTech1Questions,
  ...majorTech2Questions,
  ...fintechQuestions,
];

export type CompanyCategory = 'All' | 'FAANG' | 'Major Tech' | 'Fintech';

export const COMPANY_CATEGORIES: Record<CompanyCategory, string[]> = {
  All: [],
  FAANG: ['Google', 'Amazon', 'Meta', 'Microsoft', 'Apple', 'Netflix'],
  'Major Tech': [
    'Uber', 'Stripe', 'Airbnb', 'Twitter/X', 'LinkedIn', 'Salesforce',
    'Adobe', 'Oracle', 'IBM', 'Intel', 'Cisco', 'VMware',
    'Shopify', 'Spotify', 'Snap', 'Pinterest', 'Dropbox', 'Slack',
    'Reddit', 'Palantir', 'Databricks', 'Snowflake', 'Coinbase', 'Block/Square',
  ],
  Fintech: [
    'Goldman Sachs', 'JPMorgan Chase', 'Morgan Stanley', 'Bloomberg',
    'PayPal', 'Robinhood', 'Visa', 'Mastercard', 'Capital One',
    'Intuit', 'Plaid', 'Brex',
  ],
};

export { faangQuestions, majorTech1Questions, majorTech2Questions, fintechQuestions };
