import type { CountryText } from '@/data/country-text';

const inflation = 'Meziroční inflace, %';
const consumerPrices = 'Spotřebitelské ceny, změna za 12 měsíců, %';
const freeReuse = 'Volné užití s uvedením zdroje';

export const cs: CountryText = {
  si: {
    name: 'Slovinsko',
    office: 'Statistický úřad Republiky Slovinsko',
    licence: freeReuse,
    example: {
      question: 'Jaká je aktuální míra inflace ve Slovinsku?',
      answer:
        'V říjnu 2026 byly ceny o 3,3 % vyšší než v říjnu 2025. Nejvyšší byla inflace v květnu a červnu, kdy dosáhla 3,6 %.',
      highlight: '3,3 %',
      seriesLabel: inflation
    }
  },
  no: {
    name: 'Norsko',
    office: 'Norský statistický úřad',
    licence: 'CC BY 4.0',
    example: {
      question: 'Jak se vyvíjely ceny bydlení v Norsku?',
      answer:
        'Ve 3. čtvrtletí 2026 činil index cen stávajících bytů v Norsku 158,3 (2015 = 100). Ve 3. čtvrtletí 2025 to bylo 153,2.',
      highlight: '158,3',
      seriesLabel: 'Index cen stávajících bytů (2015 = 100)'
    }
  },
  ee: {
    name: 'Estonsko',
    office: 'Estonský statistický úřad',
    licence: 'CC BY-SA 4.0',
    example: {
      question: 'Jaká je průměrná měsíční mzda v Estonsku?',
      answer:
        'Ve 2. čtvrtletí 2026 činila průměrná hrubá měsíční mzda v Estonsku 2 243 €. Ve 2. čtvrtletí 2025 to bylo 2 126 €.',
      highlight: '2 243 €',
      seriesLabel: 'Průměrná hrubá měsíční mzda, €'
    }
  },
  fo: {
    name: 'Faerské ostrovy',
    office: 'Statistický úřad Faerských ostrovů',
    licence: 'CC BY 4.0',
    example: {
      question: 'Jaká je aktuální míra inflace na Faerských ostrovech?',
      answer:
        'V srpnu 2026 byly ceny o 2,5 % vyšší než v srpnu 2025. V únoru 2026 byly o 0,2 % nižší než o rok dříve.',
      highlight: '2,5 %',
      seriesLabel: inflation
    }
  },
  fi: {
    name: 'Finsko',
    office: 'Finský statistický úřad',
    licence: 'CC BY 4.0',
    example: {
      question: 'Jak vysoká je nezaměstnanost ve Finsku?',
      answer:
        'V září 2026 činila trendová míra nezaměstnanosti ve Finsku 10,5 %. V září 2025 to bylo 10,0 %.',
      highlight: '10,5 %',
      seriesLabel: 'Míra nezaměstnanosti, trend, %'
    }
  },
  se: {
    name: 'Švédsko',
    office: 'Švédský statistický úřad',
    licence: 'CC0',
    example: {
      question: 'Kolik lidí žije ve Švédsku?',
      answer:
        'V srpnu 2026 mělo Švédsko 10 621 103 obyvatel. V srpnu 2025 jich mělo 10 605 098.',
      highlight: '10 621 103',
      seriesLabel: 'Počet obyvatel, osoby'
    }
  },
  dk: {
    name: 'Dánsko',
    office: 'Dánský statistický úřad',
    licence: 'CC BY 4.0',
    example: {
      question: 'Kolik lidí je nezaměstnaných v Dánsku?',
      answer:
        'V září 2026 bylo v Dánsku po sezonním očištění 83 055 nezaměstnaných (netto). V září 2025 jich bylo 77 523.',
      highlight: '83 055',
      seriesLabel: 'Nezaměstnaní (netto), sezonně očištěno, osoby'
    }
  },
  nl: {
    name: 'Nizozemsko',
    office: 'Nizozemský statistický úřad',
    licence: 'CC BY 4.0',
    example: {
      question: 'Kolik lidí žije v Nizozemsku?',
      answer:
        'Na konci září 2026 mělo Nizozemsko 18 192 693 obyvatel. O rok dříve jich mělo 18 122 384.',
      highlight: '18 192 693',
      seriesLabel: 'Počet obyvatel na konci měsíce, osoby'
    }
  },
  eu: {
    name: 'EU a ESVO',
    office: 'Eurostat, statistický úřad Evropské unie',
    licence: freeReuse,
    example: {
      question: 'Jaká je míra nezaměstnanosti v EU?',
      answer:
        'V září 2026 činila míra nezaměstnanosti v EU po sezonním očištění 6,2 %. V září 2025 to bylo 6,0 %.',
      highlight: '6,2 %',
      seriesLabel: 'Míra nezaměstnanosti EU27, sezonně očištěno, %'
    }
  },
  ca: {
    name: 'Kanada',
    office: 'Kanadský statistický úřad',
    licence: 'Otevřená licence',
    example: {
      question: 'Jaká je míra nezaměstnanosti v Kanadě?',
      answer:
        'V září 2026 činila míra nezaměstnanosti v Kanadě po sezonním očištění 6,5 %. V září 2025 to bylo 7,1 %.',
      highlight: '6,5 %',
      seriesLabel: 'Míra nezaměstnanosti, sezonně očištěno, %'
    }
  },
  is: {
    name: 'Island',
    office: 'Islandský statistický úřad',
    licence: 'CC BY 4.0',
    example: {
      question: 'Jak rychle rostou mzdy na Islandu?',
      answer:
        'V září 2026 byly mzdy na Islandu o 5,6 % vyšší než o rok dříve. V září 2025 činil meziroční růst 7,8 %.',
      highlight: '5,6 %',
      seriesLabel: 'Index mezd, meziroční změna, %'
    }
  },
  hr: {
    name: 'Chorvatsko',
    office: 'Chorvatský statistický úřad',
    licence: 'Otevřená licence (Chorvatsko)',
    example: {
      question: 'Kolik turistů přijelo v srpnu do Chorvatska?',
      answer:
        'V srpnu 2026 bylo v komerčních ubytovacích zařízeních v Chorvatsku zaznamenáno 4 823 649 příjezdů turistů. V srpnu 2025 jich bylo 4 714 658.',
      highlight: '4 823 649',
      seriesLabel: 'Příjezdy turistů, osoby'
    }
  },
  ie: {
    name: 'Irsko',
    office: 'Ústřední statistický úřad Irska',
    licence: 'CC BY 4.0',
    example: {
      question: 'Jak rychle rostou ceny nemovitostí v Irsku?',
      answer:
        'Ceny rezidenčních nemovitostí v Irsku vzrostly za 12 měsíců do srpna 2026 o 5,1 %. V srpnu 2025 činil meziroční růst 7,5 %.',
      highlight: '5,1 %',
      seriesLabel: 'Ceny nemovitostí, změna za 12 měsíců, %'
    }
  },
  au: {
    name: 'Austrálie',
    office: 'Australský statistický úřad',
    licence: 'CC BY 4.0',
    example: {
      question: 'Jak rychle rostou ceny v Austrálii?',
      answer:
        'Spotřebitelské ceny v Austrálii vzrostly za 12 měsíců do září 2026 o 4,3 %. V září 2025 činil meziroční růst 3,6 %.',
      highlight: '4,3 %',
      seriesLabel: consumerPrices
    }
  },
  ax: {
    name: 'Alandy',
    office: 'Alandský úřad pro statistiku a výzkum',
    licence: 'CC BY 4.0',
    example: {
      question: 'Jaká je aktuální míra inflace na Alandech?',
      answer:
        'Spotřebitelské ceny na Alandech vzrostly za 12 měsíců do října 2026 o 2,5 %. V listopadu 2025 byly o 0,8 % nižší než o rok dříve.',
      highlight: '2,5 %',
      seriesLabel: consumerPrices
    }
  },
  mk: {
    name: 'Severní Makedonie',
    office: 'Státní statistický úřad Republiky Severní Makedonie',
    licence: freeReuse,
    example: {
      question: 'Jaká je míra inflace v Severní Makedonii?',
      answer:
        'Spotřebitelské ceny v Severní Makedonii vzrostly za 12 měsíců do října 2026 o 3,3 %. V dubnu 2026 činil meziroční růst 5,7 %.',
      highlight: '3,3 %',
      seriesLabel: consumerPrices
    }
  },
  xk: {
    name: 'Kosovo',
    office: 'Kosovská statistická agentura',
    licence: freeReuse,
    example: {
      question: 'Jaká je míra inflace v Kosovu?',
      answer:
        'Spotřebitelské ceny v Kosovu (HICP) vzrostly za 12 měsíců do března 2026 o 6,7 %. V dubnu 2025 činil meziroční růst 3,0 %.',
      highlight: '6,7 %',
      seriesLabel: 'Spotřebitelské ceny (HICP), změna za 12 měsíců, %'
    }
  },
  md: {
    name: 'Moldavsko',
    office: 'Národní statistický úřad Moldavské republiky',
    licence: 'CC BY 4.0',
    example: {
      question: 'Jak rychle loni rostly ceny v Moldavsku?',
      answer:
        'Spotřebitelské ceny v Moldavsku vzrostly v roce 2025 o 7,8 %. Největší nárůst za posledních 12 let činil 28,7 %, a to v roce 2022.',
      highlight: '7,8 %',
      seriesLabel: 'Spotřebitelské ceny, roční změna, %'
    }
  },
  lu: {
    name: 'Lucembursko',
    office: 'Národní institut statistiky a ekonomických studií Lucemburska',
    licence: 'CC0 1.0',
    example: {
      question: 'Jaká je míra nezaměstnanosti v Lucembursku?',
      answer:
        'V říjnu 2026 činila sezonně očištěná míra nezaměstnanosti v Lucembursku 6,4 %. V listopadu 2025 to bylo 6,2 %.',
      highlight: '6,4 %',
      seriesLabel: 'Míra nezaměstnanosti, sezonně očištěno, %'
    }
  },
  es: {
    name: 'Španělsko',
    office: 'Národní statistický institut Španělska',
    licence: 'CC BY 4.0',
    example: {
      question: 'Jaká je míra nezaměstnanosti ve Španělsku?',
      answer:
        'Ve třetím čtvrtletí 2026 činila míra nezaměstnanosti ve Španělsku 10,18 %. Ve třetím čtvrtletí 2025 to bylo 10,45 %.',
      highlight: '10,18 %',
      seriesLabel: 'Míra nezaměstnanosti, %'
    }
  },
  pt: {
    name: 'Portugalsko',
    office: 'Portugalský statistický úřad',
    licence: 'CC BY 4.0',
    example: {
      question: 'Jaká je míra nezaměstnanosti v Portugalsku?',
      answer:
        'V září 2026 činila míra nezaměstnanosti v Portugalsku 5,7 %. V říjnu 2025 to bylo 5,9 %.',
      highlight: '5,7 %',
      seriesLabel: 'Míra nezaměstnanosti, %'
    }
  },
  fr: {
    name: 'Francie',
    office: 'Národní institut statistiky a ekonomických studií',
    licence: 'Otevřená licence 2.0 (Etalab)',
    example: {
      question: 'Jaká je míra inflace ve Francii?',
      answer:
        'Spotřebitelské ceny ve Francii vzrostly za 12 měsíců do září 2026 o 3,0 %. V říjnu 2025 činil meziroční růst 0,9 %.',
      highlight: '3,0 %',
      seriesLabel: consumerPrices
    }
  },
  gb: {
    name: 'Spojené království',
    office: 'Úřad pro národní statistiku',
    licence: 'Open Government Licence v3.0',
    example: {
      question: 'Jaká je míra inflace ve Spojeném království?',
      answer:
        'Spotřebitelské ceny ve Spojeném království vzrostly za 12 měsíců do října 2026 o 3,6 %. V listopadu 2025 činil meziroční růst 3,2 %.',
      highlight: '3,6 %',
      seriesLabel: consumerPrices
    }
  },
  be: {
    name: 'Belgie',
    office: 'Statbel, belgický statistický úřad',
    licence: 'CC BY 4.0',
    example: {
      question: 'Jaká je míra inflace v Belgii?',
      answer:
        'Spotřebitelské ceny v Belgii (HICP) vzrostly za 12 měsíců do října 2026 o 5,2 %. V listopadu 2025 činil meziroční růst 2,6 %.',
      highlight: '5,2 %',
      seriesLabel: 'Spotřebitelské ceny (HICP), změna za 12 měsíců, %'
    }
  },
  cz: {
    name: 'Česko',
    office: 'Český statistický úřad',
    licence: 'CC BY 4.0',
    example: {
      question: 'Jaká je míra inflace v Česku?',
      answer:
        'Spotřebitelské ceny v Česku vzrostly za 12 měsíců do října 2026 o 2,4 %. V listopadu 2025 činil meziroční růst 2,1 %.',
      highlight: '2,4 %',
      seriesLabel: consumerPrices
    }
  },
  lt: {
    name: 'Litva',
    office: 'Státní datová agentura (Litevský statistický úřad)',
    licence: 'Volné užití s uvedením zdroje a data stažení',
    example: {
      question: 'Jaká je míra inflace v Litvě?',
      answer:
        'Spotřebitelské ceny v Litvě vzrostly za 12 měsíců do října 2026 o 6,7 %. V listopadu 2025 činil meziroční růst 3,8 %.',
      highlight: '6,7 %',
      seriesLabel: consumerPrices
    }
  },
  br: {
    name: 'Brazílie',
    office: 'Brazilský institut geografie a statistiky',
    licence: 'Otevřená data, volné užití s uvedením zdroje',
    example: {
      question: 'Jaká je míra inflace v Brazílii?',
      answer:
        'Spotřebitelské ceny v Brazílii (IPCA) vzrostly za 12 měsíců do října 2026 o 4,63 %. V listopadu 2025 činil meziroční růst 4,46 %.',
      highlight: '4,63 %',
      seriesLabel: 'Spotřebitelské ceny (IPCA), změna za 12 měsíců, %'
    }
  },
  pl: {
    name: 'Polsko',
    office: 'Hlavní statistický úřad Polska',
    licence: 'CC BY 4.0',
    example: {
      question: 'Jaká je míra nezaměstnanosti v Polsku?',
      answer:
        'V říjnu 2026 činila míra registrované nezaměstnanosti v Polsku 5,8 %. V říjnu 2025 to bylo 5,6 %.',
      highlight: '5,8 %',
      seriesLabel: 'Míra registrované nezaměstnanosti, %'
    }
  },
  ch: {
    name: 'Švýcarsko',
    office: 'Švýcarský federální statistický úřad',
    licence: 'Volné užití, nutno uvést zdroj',
    example: {
      question: 'Kolik lidí žije ve Švýcarsku?',
      answer:
        'Švýcarsko mělo na konci roku 2025 9 127 125 obyvatel s trvalým pobytem. Na konci roku 2024 jich bylo 9 051 029.',
      highlight: '9 127 125',
      seriesLabel: 'Obyvatelstvo s trvalým pobytem, osoby'
    }
  }
};
