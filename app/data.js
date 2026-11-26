// StatNusa data: Indonesia's headline statistics, from BPS (Statistics
// Indonesia) releases, rounded for display. The About page lists exactly
// which release each figure comes from and where rounding was applied.
//
// Everything the site shows is computed from the tables below, so the
// overview, the population and economy pages and the province table always
// agree with each other.

export const COUNTRY = {
  name: 'Indonesia',
  tagline: 'The republic in numbers — population, economy and provinces',
  capital: 'Jakarta',
  provinces: 38,
  islands: '17,001 islands',
};

// Headline indicators. `series` feeds the sparkline on each card.
export const INDICATORS = [
  { id: 'population', name: 'Population', value: '281.6 million', note: 'Mid-2024 estimate · +0.8% a year', series: [237.6, 245.4, 253.6, 261.9, 270.2, 275.8, 281.6] },
  { id: 'gdp', name: 'GDP', value: '$1.40 trillion', note: '2024, current prices · Rp 22,139 trillion', series: [0.86, 0.93, 1.02, 1.04, 1.12, 1.19, 1.32, 1.37, 1.40] },
  { id: 'growth', name: 'Economic growth', value: '5.03%', note: '2024 · tenth year near 5% outside the pandemic', series: [5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03] },
  { id: 'inflation', name: 'Inflation', value: '1.57%', note: 'December 2024, year on year', series: [3.05, 3.00, 2.84, 2.51, 2.13, 1.84, 1.71, 1.57] },
  { id: 'poverty', name: 'Poverty rate', value: '9.03%', note: 'March 2024 · 25.2 million people', series: [11.13, 10.70, 10.14, 9.78, 9.54, 9.36, 9.22, 9.03] },
  { id: 'jobs', name: 'Unemployment', value: '4.91%', note: 'August 2024 · 7.5 million people', series: [6.49, 7.07, 6.49, 5.86, 5.45, 5.32, 4.82, 4.91] },
];

// Population at each census and the latest estimate, millions.
export const POPULATION_SERIES = [
  { year: 1971, pop: 119.2 }, { year: 1980, pop: 151.3 }, { year: 1990, pop: 179.4 },
  { year: 2000, pop: 206.3 }, { year: 2010, pop: 237.6 }, { year: 2020, pop: 270.2 },
  { year: 2024, pop: 281.6 },
];

// Age structure 2024 (percent of the population, by sex). Rows sum to 100.
export const AGE_STRUCTURE = [
  { group: '0–4', male: 4.1, female: 3.9 }, { group: '5–9', male: 4.3, female: 4.1 },
  { group: '10–14', male: 4.4, female: 4.2 }, { group: '15–19', male: 4.3, female: 4.1 },
  { group: '20–24', male: 4.4, female: 4.2 }, { group: '25–29', male: 4.3, female: 4.1 },
  { group: '30–34', male: 4.1, female: 4.0 }, { group: '35–39', male: 3.9, female: 3.8 },
  { group: '40–44', male: 3.6, female: 3.6 }, { group: '45–49', male: 3.2, female: 3.3 },
  { group: '50–54', male: 2.8, female: 2.9 }, { group: '55–59', male: 2.3, female: 2.5 },
  { group: '60–64', male: 1.8, female: 2.0 }, { group: '65–69', male: 1.3, female: 1.5 },
  { group: '70–74', male: 0.8, female: 1.0 }, { group: '75+', male: 0.7, female: 1.0 },
];

// GDP growth, percent year on year.
export const GROWTH_SERIES = [
  { year: 2017, v: 5.07 }, { year: 2018, v: 5.17 }, { year: 2019, v: 5.02 },
  { year: 2020, v: -2.07 }, { year: 2021, v: 3.70 }, { year: 2022, v: 5.31 },
  { year: 2023, v: 5.05 }, { year: 2024, v: 5.03 },
];

// Inflation through 2024, percent year on year by month.
export const INFLATION_2024 = [
  { m: 'Jan', v: 2.57 }, { m: 'Feb', v: 2.75 }, { m: 'Mar', v: 3.05 }, { m: 'Apr', v: 3.00 },
  { m: 'May', v: 2.84 }, { m: 'Jun', v: 2.51 }, { m: 'Jul', v: 2.13 }, { m: 'Aug', v: 2.12 },
  { m: 'Sep', v: 1.84 }, { m: 'Oct', v: 1.71 }, { m: 'Nov', v: 1.55 }, { m: 'Dec', v: 1.57 },
];

// Shares of GDP by sector, 2024, percent. Sums to 100.
export const SECTORS = [
  { name: 'Manufacturing', share: 18.98, color: '#38618c' },
  { name: 'Trade & vehicle repair', share: 13.08, color: '#2e7d4f' },
  { name: 'Agriculture & forestry', share: 12.61, color: '#7a9e43' },
  { name: 'Construction', share: 10.40, color: '#b07d2b' },
  { name: 'Mining & quarrying', share: 8.90, color: '#6d5a8c' },
  { name: 'Transport & warehousing', share: 5.90, color: '#4a90b8' },
  { name: 'Information & communication', share: 4.30, color: '#c2504a' },
  { name: 'Financial services', share: 4.10, color: '#2a9d8f' },
  { name: 'Public administration', share: 3.40, color: '#8c6d3f' },
  { name: 'All other sectors', share: 18.33, color: '#9aa5a0' },
];

// Leading export commodities, 2024, US$ billion (approximate, rounded).
export const EXPORTS = [
  { name: 'Coal', value: 30.6 }, { name: 'Palm oil & derivatives', value: 27.9 },
  { name: 'Iron & steel', value: 26.9 }, { name: 'Natural gas', value: 15.3 },
  { name: 'Electrical machinery', value: 14.8 }, { name: 'Garments', value: 8.6 },
  { name: 'Footwear', value: 6.9 },
];

// The 38 provinces: population in millions (2020 census; the six newest
// provinces use 2024 estimates, marked *) and land area in km².
export const PROVINCES = [
  { name: 'West Java', capital: 'Bandung', region: 'Java', pop: 48.27, area: 35378 },
  { name: 'East Java', capital: 'Surabaya', region: 'Java', pop: 40.67, area: 47799 },
  { name: 'Central Java', capital: 'Semarang', region: 'Java', pop: 36.52, area: 32801 },
  { name: 'North Sumatra', capital: 'Medan', region: 'Sumatra', pop: 14.80, area: 72981 },
  { name: 'Banten', capital: 'Serang', region: 'Java', pop: 11.90, area: 9663 },
  { name: 'Jakarta', capital: '—', region: 'Java', pop: 10.56, area: 664 },
  { name: 'South Sulawesi', capital: 'Makassar', region: 'Sulawesi', pop: 9.07, area: 46717 },
  { name: 'Lampung', capital: 'Bandar Lampung', region: 'Sumatra', pop: 9.01, area: 34624 },
  { name: 'South Sumatra', capital: 'Palembang', region: 'Sumatra', pop: 8.47, area: 91592 },
  { name: 'Riau', capital: 'Pekanbaru', region: 'Sumatra', pop: 6.49, area: 87024 },
  { name: 'West Sumatra', capital: 'Padang', region: 'Sumatra', pop: 5.53, area: 42013 },
  { name: 'West Kalimantan', capital: 'Pontianak', region: 'Kalimantan', pop: 5.41, area: 147307 },
  { name: 'East Nusa Tenggara', capital: 'Kupang', region: 'Bali & Nusa Tenggara', pop: 5.33, area: 48718 },
  { name: 'West Nusa Tenggara', capital: 'Mataram', region: 'Bali & Nusa Tenggara', pop: 5.32, area: 20153 },
  { name: 'Aceh', capital: 'Banda Aceh', region: 'Sumatra', pop: 5.27, area: 57956 },
  { name: 'Bali', capital: 'Denpasar', region: 'Bali & Nusa Tenggara', pop: 4.32, area: 5780 },
  { name: 'South Kalimantan', capital: 'Banjarmasin', region: 'Kalimantan', pop: 4.07, area: 38744 },
  { name: 'East Kalimantan', capital: 'Samarinda', region: 'Kalimantan', pop: 3.77, area: 127347 },
  { name: 'Yogyakarta', capital: 'Yogyakarta', region: 'Java', pop: 3.67, area: 3133 },
  { name: 'Jambi', capital: 'Jambi', region: 'Sumatra', pop: 3.55, area: 50058 },
  { name: 'Central Sulawesi', capital: 'Palu', region: 'Sulawesi', pop: 2.99, area: 61841 },
  { name: 'Central Kalimantan', capital: 'Palangka Raya', region: 'Kalimantan', pop: 2.67, area: 153565 },
  { name: 'Southeast Sulawesi', capital: 'Kendari', region: 'Sulawesi', pop: 2.62, area: 38068 },
  { name: 'North Sulawesi', capital: 'Manado', region: 'Sulawesi', pop: 2.62, area: 13892 },
  { name: 'Riau Islands', capital: 'Tanjung Pinang', region: 'Sumatra', pop: 2.06, area: 8202 },
  { name: 'Bengkulu', capital: 'Bengkulu', region: 'Sumatra', pop: 2.01, area: 19919 },
  { name: 'Maluku', capital: 'Ambon', region: 'Maluku & Papua', pop: 1.85, area: 46914 },
  { name: 'Bangka Belitung', capital: 'Pangkal Pinang', region: 'Sumatra', pop: 1.46, area: 16424 },
  { name: 'West Sulawesi', capital: 'Mamuju', region: 'Sulawesi', pop: 1.42, area: 16787 },
  { name: 'Highland Papua *', capital: 'Wamena', region: 'Maluku & Papua', pop: 1.39, area: 51152 },
  { name: 'Central Papua *', capital: 'Nabire', region: 'Maluku & Papua', pop: 1.34, area: 66048 },
  { name: 'North Maluku', capital: 'Sofifi', region: 'Maluku & Papua', pop: 1.28, area: 31983 },
  { name: 'Gorontalo', capital: 'Gorontalo', region: 'Sulawesi', pop: 1.17, area: 11257 },
  { name: 'Papua *', capital: 'Jayapura', region: 'Maluku & Papua', pop: 1.06, area: 82191 },
  { name: 'Southwest Papua *', capital: 'Sorong', region: 'Maluku & Papua', pop: 0.59, area: 39167 },
  { name: 'West Papua *', capital: 'Manokwari', region: 'Maluku & Papua', pop: 0.56, area: 64742 },
  { name: 'South Papua *', capital: 'Merauke', region: 'Maluku & Papua', pop: 0.52, area: 117849 },
  { name: 'North Kalimantan', capital: 'Tanjung Selor', region: 'Kalimantan', pop: 0.70, area: 75468 },
];

export const REGIONS = ['All regions', 'Sumatra', 'Java', 'Kalimantan', 'Sulawesi', 'Bali & Nusa Tenggara', 'Maluku & Papua'];
