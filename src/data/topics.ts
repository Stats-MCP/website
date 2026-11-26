import type { FaqItem } from '@/i18n/ui';

export interface TopicTable {
  /** Country id in `countries`. */
  country: string;
  code: string;
  label: string;
  url: string;
}

export interface Topic {
  slug: string;
  name: string;
  seoTitle: string;
  description: string;
  title: string;
  intro: string;
  about: string;
  prompts: string[];
  faq: FaqItem[];
  /** Tables checked on the live endpoint on 2026-11-26. */
  tables: TopicTable[];
}

export const topicPath = (topic: Topic): string => `${topic.slug}/`;

export const topics: Topic[] = [
  {
    slug: 'inflation',
    name: 'Inflation',
    seoTitle: 'Inflation data for AI assistants: official CPI — StatsMCP',
    description:
      'Official inflation and consumer price index (CPI, HICP) tables from national statistics offices and Eurostat, for Claude, ChatGPT and Cursor.',
    title: 'Official inflation data in your AI assistant',
    intro:
      'Ask Claude, ChatGPT or Cursor for the latest inflation rate of a country. StatsMCP reads the consumer price index tables of the national statistics office or Eurostat, and gives the figure with the source.',
    about:
      'Inflation is the change of the consumer price index (CPI) over 12 months. In the EU and EFTA, offices also publish the harmonised index of consumer prices (HICP). The HICP uses the same method in every country, so use it to compare countries.',
    prompts: [
      'What is the latest inflation rate in Sweden?',
      'Compare inflation in Denmark, Norway and Finland in 2026.',
      'How much have food prices increased in Slovenia in the last 12 months?',
      'Which EU country has the highest HICP inflation?'
    ],
    faq: [
      {
        question: 'Which inflation figure does the assistant give?',
        answer:
          'It gives the annual rate of change of the consumer price index, unless you ask for another measure. You can also ask for the monthly change or for a group of goods, such as food or energy.'
      },
      {
        question: 'How current is the data?',
        answer:
          'StatsMCP reads the tables of the office when you ask. Most offices publish inflation every month, a few weeks after the month ends. Australia also publishes a quarterly CPI.'
      },
      {
        question: 'Should I use the CPI or the HICP?',
        answer:
          'Use the national CPI for one country. Use the HICP from Eurostat to compare EU and EFTA countries, because it uses the same method everywhere.'
      }
    ],
    tables: [
      {
        country: 'si',
        code: 'H281S',
        label: 'Inflation, monthly',
        url: 'https://pxweb.stat.si/SiStatData/pxweb/en/Data/-/H281S.px'
      },
      {
        country: 'no',
        code: '14710',
        label: 'Consumer price index, monthly',
        url: 'https://www.ssb.no/en/statbank/table/14710'
      },
      {
        country: 'ee',
        code: 'IA021',
        label: 'Consumer price index, change, monthly',
        url: 'https://andmed.stat.ee/en/stat/IA021'
      },
      {
        country: 'fo',
        code: 'pris_alt_t',
        label: 'Consumer price index by commodity group',
        url: 'https://statbank.hagstova.fo/pxweb/en/H2/H2__IP__IP02/pris_alt_t.px/'
      },
      {
        country: 'fi',
        code: '11xt',
        label: 'Consumer price index, overall index, yearly',
        url: 'https://pxdata.stat.fi/PxWeb/pxweb/en/StatFin/StatFin__khi/11xt.px/'
      },
      {
        country: 'se',
        code: 'TAB6596',
        label: 'Consumer Price Index (CPI), monthly',
        url: 'https://statistikdatabasen2.scb.se/en/table/TAB6596'
      },
      {
        country: 'dk',
        code: 'PRIS01',
        label: 'Consumer price index, monthly',
        url: 'https://www.statbank.dk/PRIS01'
      },
      {
        country: 'nl',
        code: '86141ENG',
        label: 'Consumer prices; CPI, index and rates of change',
        url: 'https://www.cbs.nl/en-gb/figures/detail/86141ENG'
      },
      {
        country: 'eu',
        code: 'prc_hicp_minr',
        label: 'HICP, indices and rates of change, monthly',
        url: 'https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table?lang=en'
      },
      {
        country: 'ca',
        code: '18100004',
        label: 'Consumer Price Index, monthly',
        url: 'https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1810000401'
      },
      {
        country: 'is',
        code: 'VIS01000',
        label: 'Consumer price index and changes',
        url: 'https://px.hagstofa.is/pxen/pxweb/en/Efnahagur/Efnahagur__visitolur__1_vnv__1_vnv/VIS01000.px/'
      },
      {
        country: 'hr',
        code: 'ME_PS09',
        label: 'Consumer price indices (ECOICOP), monthly',
        url: 'https://web.dzs.hr/PXWeb/pxweb/en/Cijene/Cijene__Indeksi%20potro%C5%A1a%C4%8Dkih%20cijena__Indeksi%20potro%C5%A1a%C4%8Dkih%20cijena%20%E2%80%93%20ECOICOP%2C%20ver.%202/ME_PS09.px/'
      },
      {
        country: 'ie',
        code: 'CPM02',
        label: 'Consumer Price Index, monthly',
        url: 'https://data.cso.ie/table/CPM02'
      },
      {
        country: 'au',
        code: 'CPI_M',
        label: 'Monthly Consumer Price Index (CPI) indicator',
        url: 'https://dataexplorer.abs.gov.au/vis?df[ds]=ABS_ABS_TOPICS&df[id]=CPI_M&df[ag]=ABS'
      }
    ]
  },
  {
    slug: 'unemployment',
    name: 'Unemployment',
    seoTitle: 'Unemployment rate data for AI assistants — StatsMCP',
    description:
      'Official unemployment tables from national statistics offices and Eurostat. Ask Claude, ChatGPT or Cursor for the latest rate, with the source.',
    title: 'Official unemployment data in your AI assistant',
    intro:
      'Ask Claude, ChatGPT or Cursor for the unemployment rate of a country, a region or an age group. StatsMCP reads the labour market tables of the statistics office and gives the figure with the source.',
    about:
      'Most offices measure unemployment with the Labour Force Survey and the ILO definition. Some also publish registered unemployment, which counts people at the employment office. The two figures are different, so the assistant names the measure in the answer.',
    prompts: [
      'How high is unemployment in Finland?',
      'Is youth unemployment in Sweden higher than a year ago?',
      'Compare the unemployment rate in Ireland and the EU.',
      'How has unemployment in Canada changed this year?'
    ],
    faq: [
      {
        question: 'Why do two unemployment figures for one country differ?',
        answer:
          'The Labour Force Survey rate and the registered unemployment rate use different definitions. Seasonally adjusted and unadjusted figures also differ. Ask the assistant which measure it used.'
      },
      {
        question: 'Can I get unemployment for a region?',
        answer:
          'Yes, when the office publishes it. Eurostat has unemployment rates by NUTS 2 region for all EU countries.'
      },
      {
        question: 'Why is Croatia not in the list?',
        answer:
          'The Croatian Bureau of Statistics does not publish a monthly unemployment table in its PX-Web database. Use the Eurostat endpoint for Croatia.'
      }
    ],
    tables: [
      {
        country: 'si',
        code: '0762013S',
        label: 'Unemployment rate, monthly',
        url: 'https://pxweb.stat.si/SiStatData/pxweb/en/Data/-/0762013S.px'
      },
      {
        country: 'no',
        code: '13760',
        label: 'Labour force, employment and unemployment, monthly',
        url: 'https://www.ssb.no/en/statbank/table/13760'
      },
      {
        country: 'ee',
        code: 'NH21',
        label: 'Unemployment rate by age and sex',
        url: 'https://andmed.stat.ee/en/stat/NH21'
      },
      {
        country: 'fo',
        code: 'arl_pctkyn_t',
        label: 'Unemployment in number and per cent, monthly',
        url: 'https://statbank.hagstova.fo/pxweb/en/H2/H2__AM__AMS__ARL/arl_pctkyn_t.px/'
      },
      {
        country: 'fi',
        code: '135z',
        label: 'Labour Force Survey key indicators, monthly',
        url: 'https://pxdata.stat.fi/PxWeb/pxweb/en/StatFin/StatFin__tyti/135z.px/'
      },
      {
        country: 'se',
        code: 'TAB2907',
        label: 'Unemployed persons (LFS), monthly',
        url: 'https://statistikdatabasen2.scb.se/en/table/TAB2907'
      },
      {
        country: 'dk',
        code: 'AUP01',
        label: 'Unemployment in per cent of the labour force',
        url: 'https://www.statbank.dk/AUP01'
      },
      {
        country: 'nl',
        code: '80590ENG',
        label: 'Labour participation and unemployment, monthly',
        url: 'https://www.cbs.nl/en-gb/figures/detail/80590ENG'
      },
      {
        country: 'eu',
        code: 'une_rt_m',
        label: 'Unemployment by sex and age, monthly',
        url: 'https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table?lang=en'
      },
      {
        country: 'ca',
        code: '14100017',
        label: 'Labour force characteristics, monthly',
        url: 'https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1410001701'
      },
      {
        country: 'is',
        code: 'VIN00002',
        label: 'Employment and unemployment, seasonally adjusted, monthly',
        url: 'https://px.hagstofa.is/pxen/pxweb/en/Samfelag/Samfelag__vinnumarkadur__vinnumarkadsrannsokn__1_manadartolur/VIN00002.px/'
      },
      {
        country: 'ie',
        code: 'MUM01',
        label: 'Monthly unemployment, seasonally adjusted',
        url: 'https://data.cso.ie/table/MUM01'
      },
      {
        country: 'au',
        code: 'LF',
        label: 'Labour Force',
        url: 'https://dataexplorer.abs.gov.au/vis?df[ds]=ABS_ABS_TOPICS&df[id]=LF&df[ag]=ABS'
      }
    ]
  },
  {
    slug: 'population',
    name: 'Population',
    seoTitle: 'Population statistics for AI assistants — StatsMCP',
    description:
      'Official population tables from national statistics offices and Eurostat. Ask Claude, ChatGPT or Cursor how many people live in a country, with sources.',
    title: 'Official population data in your AI assistant',
    intro:
      'Ask Claude, ChatGPT or Cursor how many people live in a country, a region or a municipality. StatsMCP reads the population tables of the statistics office and gives the figure with the source.',
    about:
      'Statistics offices count the population on a reference date, for example 1 January or the first day of a quarter. Many also publish the population by age, sex, region and citizenship, and the changes from births, deaths and migration.',
    prompts: [
      'How many people live in Sweden?',
      'Which Danish municipalities grew fastest in 2025?',
      'How many people aged 65 or more live in Estonia?',
      'Compare the population of the Nordic countries.'
    ],
    faq: [
      {
        question: 'Why do population figures for one country differ?',
        answer:
          'Offices use different reference dates, such as 1 January or 30 June. Some count residents, and others count people with a registered address. The answer names the date and the table.'
      },
      {
        question: 'Can I get population by municipality or region?',
        answer:
          'Yes, for most offices. Name the region in your question, and the assistant searches for a regional table.'
      },
      {
        question: 'Does StatsMCP have population forecasts?',
        answer:
          'Yes, when the office publishes them. Ask for a population projection, and the assistant searches for that table.'
      }
    ],
    tables: [
      {
        country: 'si',
        code: '05A1002S',
        label: 'Population by sex, quarterly',
        url: 'https://pxweb.stat.si/SiStatData/pxweb/en/Data/-/05A1002S.px'
      },
      {
        country: 'no',
        code: '10211',
        label: 'Population by sex and age, yearly',
        url: 'https://www.ssb.no/en/statbank/table/10211'
      },
      {
        country: 'ee',
        code: 'RV021',
        label: 'Population by sex and age group, 1 January',
        url: 'https://andmed.stat.ee/en/stat/RV021'
      },
      {
        country: 'fo',
        code: 'fo_sogtol',
        label: 'Population, historical figures',
        url: 'https://statbank.hagstova.fo/pxweb/en/H2/H2__IB__IB08/fo_sogtol.px/'
      },
      {
        country: 'fi',
        code: '11rb',
        label: 'Population on 31 December',
        url: 'https://pxdata.stat.fi/PxWeb/pxweb/en/StatFin/StatFin__vaerak/11rb.px/'
      },
      {
        country: 'se',
        code: 'TAB6471',
        label: 'Population per month by region, age and sex',
        url: 'https://statistikdatabasen2.scb.se/en/table/TAB6471'
      },
      {
        country: 'dk',
        code: 'FOLK1A',
        label: 'Population on the first day of the quarter',
        url: 'https://www.statbank.dk/FOLK1A'
      },
      {
        country: 'nl',
        code: '83474ENG',
        label: 'Population dynamics, month and year',
        url: 'https://www.cbs.nl/en-gb/figures/detail/83474ENG'
      },
      {
        country: 'eu',
        code: 'tps00001',
        label: 'Population on 1 January',
        url: 'https://ec.europa.eu/eurostat/databrowser/view/tps00001/default/table?lang=en'
      },
      {
        country: 'ca',
        code: '17100009',
        label: 'Population estimates, quarterly',
        url: 'https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1710000901'
      },
      {
        country: 'is',
        code: 'MAN00101',
        label: 'Population by sex and age',
        url: 'https://px.hagstofa.is/pxen/pxweb/en/Ibuar/Ibuar__mannfjoldi__1_yfirlit__yfirlit_mannfjolda/MAN00101.px/'
      },
      {
        country: 'hr',
        code: 'SP22_2',
        label: 'Population estimate by age and sex, 31 December',
        url: 'https://web.dzs.hr/PXWeb/pxweb/en/Stanovni%C5%A1tvo/Stanovni%C5%A1tvo__Procjene%20stanovni%C5%A1tva/SP22_2.px/'
      },
      {
        country: 'ie',
        code: 'PEA01',
        label: 'Population estimates (persons in April)',
        url: 'https://data.cso.ie/table/PEA01'
      },
      {
        country: 'au',
        code: 'ERP_Q',
        label: 'Quarterly population estimates (ERP)',
        url: 'https://dataexplorer.abs.gov.au/vis?df[ds]=ABS_ABS_TOPICS&df[id]=ERP_Q&df[ag]=ABS'
      }
    ]
  },
  {
    slug: 'house-prices',
    name: 'House prices',
    seoTitle: 'House price index data for AI assistants — StatsMCP',
    description:
      'Official house price index tables from national statistics offices and Eurostat. Ask Claude, ChatGPT or Cursor how house prices changed, with sources.',
    title: 'Official house price data in your AI assistant',
    intro:
      'Ask Claude, ChatGPT or Cursor how house prices changed in a country or a region. StatsMCP reads the house price index tables of the statistics office and gives the figure with the source.',
    about:
      'A house price index shows the change of dwelling prices against a base year, for example 2015 = 100. Offices publish it for new and existing dwellings, and often by region and dwelling type. Eurostat publishes a house price index for all EU countries.',
    prompts: [
      'How have house prices changed in Norway?',
      'Compare house price growth in Ireland and the Netherlands.',
      'Did apartment prices in Tallinn fall last year?',
      'Which EU country had the biggest house price increase?'
    ],
    faq: [
      {
        question: 'Does the index show the price of a house?',
        answer:
          'No. An index shows the change of prices against a base period. Some offices also publish average prices per square metre, and the assistant can search for those tables.'
      },
      {
        question: 'Why is the Canadian index for new houses only?',
        answer:
          'Statistics Canada publishes a New Housing Price Index. It measures the prices that builders charge for new houses.'
      },
      {
        question: 'How often do offices publish house prices?',
        answer:
          'Most offices publish the index every quarter. Canada, Finland and Ireland also publish it every month.'
      }
    ],
    tables: [
      {
        country: 'si',
        code: '0419001S',
        label: 'House price indices, quarterly',
        url: 'https://pxweb.stat.si/SiStatData/pxweb/en/Data/-/0419001S.px'
      },
      {
        country: 'no',
        code: '07221',
        label: 'Prices for existing dwellings, quarterly',
        url: 'https://www.ssb.no/en/statbank/table/07221'
      },
      {
        country: 'ee',
        code: 'IA028',
        label: 'Dwelling price index, quarterly',
        url: 'https://andmed.stat.ee/en/stat/IA028'
      },
      {
        country: 'fo',
        code: 'hus_solur',
        label: 'House prices and number of sold houses',
        url: 'https://statbank.hagstova.fo/pxweb/en/H2/H2__IP__IP04/hus_solur.px/'
      },
      {
        country: 'fi',
        code: '15is',
        label: 'Prices of old dwellings, quarterly',
        url: 'https://pxdata.stat.fi/PxWeb/pxweb/en/StatFin/StatFin__ashi/15is.px/'
      },
      {
        country: 'se',
        code: 'TAB1150',
        label: 'Real estate price index for one- and two-dwelling buildings',
        url: 'https://statistikdatabasen2.scb.se/en/table/TAB1150'
      },
      {
        country: 'dk',
        code: 'EJ56',
        label: 'Price index for sales of property',
        url: 'https://www.statbank.dk/EJ56'
      },
      {
        country: 'nl',
        code: '85773ENG',
        label: 'Existing own homes; purchase price index',
        url: 'https://www.cbs.nl/en-gb/figures/detail/85773ENG'
      },
      {
        country: 'eu',
        code: 'prc_hpi_q',
        label: 'House price index, quarterly',
        url: 'https://ec.europa.eu/eurostat/databrowser/view/prc_hpi_q/default/table?lang=en'
      },
      {
        country: 'ca',
        code: '18100205',
        label: 'New housing price index, monthly',
        url: 'https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1810020501'
      },
      {
        country: 'is',
        code: 'VIS01106',
        label: 'Residential property market price index',
        url: 'https://px.hagstofa.is/pxen/pxweb/en/Efnahagur/Efnahagur__visitolur__1_vnv__3_greiningarvisitolur/VIS01106.px/'
      },
      {
        country: 'hr',
        code: 'ME_PS14',
        label: 'House price indices, quarterly',
        url: 'https://web.dzs.hr/PXWeb/pxweb/en/Cijene/Cijene__Indeksi%20cijena%20stambenih%20objekata/ME_PS14.px/'
      },
      {
        country: 'ie',
        code: 'HPM09',
        label: 'Residential Property Price Index, monthly',
        url: 'https://data.cso.ie/table/HPM09'
      },
      {
        country: 'au',
        code: 'RES_DWELL_ST',
        label: 'Residential dwellings: values and mean price',
        url: 'https://dataexplorer.abs.gov.au/vis?df[ds]=ABS_ABS_TOPICS&df[id]=RES_DWELL_ST&df[ag]=ABS'
      }
    ]
  }
];
