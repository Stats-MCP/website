import type { CountryText } from '@/data/country-text';

const inflation = 'Inflazione annua, %';
const consumerPrices = 'Prezzi al consumo, variazione su 12 mesi, %';
const attribution = 'Riutilizzo libero con citazione della fonte';

export const it: CountryText = {
  si: {
    name: 'Slovenia',
    office: 'Ufficio statistico della Repubblica di Slovenia',
    licence: attribution,
    example: {
      question: 'Qual è l’ultimo tasso di inflazione in Slovenia?',
      answer:
        'A ottobre 2026 i prezzi erano più alti del 3,3% rispetto a ottobre 2025. L’inflazione ha toccato il picco a maggio e giugno (3,6%).',
      highlight: '3,3%',
      seriesLabel: inflation
    }
  },
  no: {
    name: 'Norvegia',
    office: 'Ufficio statistico della Norvegia',
    licence: 'CC BY 4.0',
    example: {
      question: 'Come sono cambiati i prezzi delle case in Norvegia?',
      answer:
        'Nel terzo trimestre 2026 l’indice dei prezzi delle abitazioni esistenti in Norvegia era pari a 158,3 (2015 = 100). Nel terzo trimestre 2025 era 153,2.',
      highlight: '158,3',
      seriesLabel: 'Indice dei prezzi delle abitazioni esistenti (2015 = 100)'
    }
  },
  ee: {
    name: 'Estonia',
    office: 'Ufficio statistico dell’Estonia',
    licence: 'CC BY-SA 4.0',
    example: {
      question: 'Qual è il salario mensile medio in Estonia?',
      answer:
        'Nel secondo trimestre 2026 il salario mensile lordo medio in Estonia era di 2.243 €. Nel secondo trimestre 2025 era di 2.126 €.',
      highlight: '2.243 €',
      seriesLabel: 'Salario mensile lordo medio, €'
    }
  },
  fo: {
    name: 'Isole Fær Øer',
    office: 'Ufficio statistico delle Isole Fær Øer',
    licence: 'CC BY 4.0',
    example: {
      question: 'Qual è l’ultimo tasso di inflazione nelle Isole Fær Øer?',
      answer:
        'Ad agosto 2026 i prezzi erano più alti del 2,5% rispetto ad agosto 2025. A febbraio 2026 erano più bassi dello 0,2% rispetto a un anno prima.',
      highlight: '2,5%',
      seriesLabel: inflation
    }
  },
  fi: {
    name: 'Finlandia',
    office: 'Ufficio statistico della Finlandia',
    licence: 'CC BY 4.0',
    example: {
      question: 'Quanto è alta la disoccupazione in Finlandia?',
      answer:
        'A settembre 2026 il tasso di disoccupazione in Finlandia (componente di trend) era del 10,5%. A settembre 2025 era del 10,0%.',
      highlight: '10,5%',
      seriesLabel: 'Tasso di disoccupazione, trend, %'
    }
  },
  se: {
    name: 'Svezia',
    office: 'Ufficio statistico della Svezia',
    licence: 'CC0',
    example: {
      question: 'Quante persone vivono in Svezia?',
      answer:
        'Ad agosto 2026 la Svezia contava 10.621.103 abitanti. Ad agosto 2025 ne contava 10.605.098.',
      highlight: '10.621.103',
      seriesLabel: 'Popolazione, persone'
    }
  },
  dk: {
    name: 'Danimarca',
    office: 'Ufficio statistico della Danimarca',
    licence: 'CC BY 4.0',
    example: {
      question: 'Quante persone sono disoccupate in Danimarca?',
      answer:
        'A settembre 2026 la Danimarca contava 83.055 disoccupati netti (dato destagionalizzato). A settembre 2025 erano 77.523.',
      highlight: '83.055',
      seriesLabel: 'Disoccupati netti, destagionalizzati, persone'
    }
  },
  nl: {
    name: 'Paesi Bassi',
    office: 'Ufficio centrale di statistica dei Paesi Bassi',
    licence: 'CC BY 4.0',
    example: {
      question: 'Quante persone vivono nei Paesi Bassi?',
      answer:
        'A fine settembre 2026 i Paesi Bassi contavano 18.192.693 abitanti. Un anno prima ne contavano 18.122.384.',
      highlight: '18.192.693',
      seriesLabel: 'Popolazione a fine mese, persone'
    }
  },
  eu: {
    name: 'UE ed EFTA',
    office: 'Eurostat, l’ufficio statistico dell’Unione europea',
    licence: attribution,
    example: {
      question: 'Qual è il tasso di disoccupazione nell’UE?',
      answer:
        'A settembre 2026 il tasso di disoccupazione dell’UE era del 6,2%, al netto della stagionalità. A settembre 2025 era del 6,0%.',
      highlight: '6,2%',
      seriesLabel: 'Tasso di disoccupazione UE27, destagionalizzato, %'
    }
  },
  ca: {
    name: 'Canada',
    office: 'Statistics Canada',
    licence: 'Licenza aperta di Statistics Canada',
    example: {
      question: 'Qual è il tasso di disoccupazione in Canada?',
      answer:
        'A settembre 2026 il tasso di disoccupazione in Canada era del 6,5%, al netto della stagionalità. A settembre 2025 era del 7,1%.',
      highlight: '6,5%',
      seriesLabel: 'Tasso di disoccupazione, destagionalizzato, %'
    }
  },
  is: {
    name: 'Islanda',
    office: 'Ufficio statistico dell’Islanda',
    licence: 'CC BY 4.0',
    example: {
      question: 'Con che ritmo crescono i salari in Islanda?',
      answer:
        'A settembre 2026 i salari in Islanda erano più alti del 5,6% rispetto a un anno prima. A settembre 2025 l’aumento annuo era del 7,8%.',
      highlight: '5,6%',
      seriesLabel: 'Indice dei salari, variazione annua, %'
    }
  },
  hr: {
    name: 'Croazia',
    office: 'Ufficio statistico croato',
    licence: 'Licenza aperta (Croazia)',
    example: {
      question: 'Quanti arrivi turistici ha registrato la Croazia ad agosto?',
      answer:
        'Ad agosto 2026 la Croazia ha registrato 4.823.649 arrivi turistici nelle strutture ricettive. Ad agosto 2025 ne aveva registrati 4.714.658.',
      highlight: '4.823.649',
      seriesLabel: 'Arrivi turistici, persone'
    }
  },
  ie: {
    name: 'Irlanda',
    office: 'Ufficio centrale di statistica dell’Irlanda',
    licence: 'CC BY 4.0',
    example: {
      question: 'Con che ritmo crescono i prezzi degli immobili in Irlanda?',
      answer:
        'Nei 12 mesi fino ad agosto 2026 i prezzi degli immobili residenziali in Irlanda sono aumentati del 5,1%. Ad agosto 2025 l’aumento annuo era del 7,5%.',
      highlight: '5,1%',
      seriesLabel: 'Prezzi degli immobili, variazione su 12 mesi, %'
    }
  },
  au: {
    name: 'Australia',
    office: 'Ufficio australiano di statistica',
    licence: 'CC BY 4.0',
    example: {
      question: 'Con che ritmo crescono i prezzi in Australia?',
      answer:
        'Nei 12 mesi fino a settembre 2026 i prezzi al consumo in Australia sono aumentati del 4,3%. A settembre 2025 l’aumento annuo era del 3,6%.',
      highlight: '4,3%',
      seriesLabel: consumerPrices
    }
  },
  ax: {
    name: 'Isole Åland',
    office: 'Ufficio di statistica e ricerca delle Isole Åland',
    licence: 'CC BY 4.0',
    example: {
      question: 'Qual è l’ultimo tasso di inflazione nelle Isole Åland?',
      answer:
        'Nei 12 mesi fino a ottobre 2026 i prezzi al consumo nelle Isole Åland sono aumentati del 2,5%. A novembre 2025 erano più bassi dello 0,8% rispetto a un anno prima.',
      highlight: '2,5%',
      seriesLabel: consumerPrices
    }
  },
  mk: {
    name: 'Macedonia del Nord',
    office: 'Ufficio statistico statale della Repubblica di Macedonia del Nord',
    licence: attribution,
    example: {
      question: 'Qual è il tasso di inflazione in Macedonia del Nord?',
      answer:
        'Nei 12 mesi fino a ottobre 2026 i prezzi al consumo in Macedonia del Nord sono aumentati del 3,3%. Ad aprile 2026 l’aumento annuo era del 5,7%.',
      highlight: '3,3%',
      seriesLabel: consumerPrices
    }
  },
  xk: {
    name: 'Kosovo',
    office: 'Agenzia di statistica del Kosovo',
    licence: attribution,
    example: {
      question: 'Qual è il tasso di inflazione in Kosovo?',
      answer:
        'Nei 12 mesi fino a marzo 2026 i prezzi al consumo in Kosovo (IPCA) sono aumentati del 6,7%. Ad aprile 2025 l’aumento annuo era del 3,0%.',
      highlight: '6,7%',
      seriesLabel: 'Prezzi al consumo (IPCA), variazione su 12 mesi, %'
    }
  },
  md: {
    name: 'Moldavia',
    office: 'Ufficio nazionale di statistica della Repubblica di Moldova',
    licence: 'CC BY 4.0',
    example: {
      question: 'Quanto sono aumentati i prezzi in Moldavia l’anno scorso?',
      answer:
        'Nel 2025 i prezzi al consumo in Moldavia sono aumentati del 7,8%. L’aumento più forte degli ultimi 12 anni è stato del 28,7%, nel 2022.',
      highlight: '7,8%',
      seriesLabel: 'Prezzi al consumo, variazione annua, %'
    }
  },
  lu: {
    name: 'Lussemburgo',
    office:
      'Istituto nazionale di statistica e studi economici del Granducato di Lussemburgo',
    licence: 'CC0 1.0',
    example: {
      question: 'Qual è il tasso di disoccupazione in Lussemburgo?',
      answer:
        'A ottobre 2026 il tasso di disoccupazione destagionalizzato in Lussemburgo era del 6,4%. A novembre 2025 era del 6,2%.',
      highlight: '6,4%',
      seriesLabel: 'Tasso di disoccupazione, destagionalizzato, %'
    }
  },
  es: {
    name: 'Spagna',
    office: 'Istituto nazionale di statistica della Spagna',
    licence: 'CC BY 4.0',
    example: {
      question: 'Qual è il tasso di disoccupazione in Spagna?',
      answer:
        'Nel terzo trimestre 2026 il tasso di disoccupazione in Spagna era del 10,18%. Nel terzo trimestre 2025 era del 10,45%.',
      highlight: '10,18%',
      seriesLabel: 'Tasso di disoccupazione, %'
    }
  },
  pt: {
    name: 'Portogallo',
    office: 'Istituto nazionale di statistica del Portogallo',
    licence: 'CC BY 4.0',
    example: {
      question: 'Qual è il tasso di disoccupazione in Portogallo?',
      answer:
        'A settembre 2026 il tasso di disoccupazione in Portogallo era del 5,7%. A ottobre 2025 era del 5,9%.',
      highlight: '5,7%',
      seriesLabel: 'Tasso di disoccupazione, %'
    }
  },
  fr: {
    name: 'Francia',
    office: 'Istituto nazionale di statistica e studi economici della Francia',
    licence: 'Licence Ouverte 2.0 (Etalab)',
    example: {
      question: 'Qual è il tasso di inflazione in Francia?',
      answer:
        'Nei 12 mesi fino a settembre 2026 i prezzi al consumo in Francia sono aumentati del 3,0%. A ottobre 2025 l’aumento annuo era dello 0,9%.',
      highlight: '3,0%',
      seriesLabel: consumerPrices
    }
  },
  gb: {
    name: 'Regno Unito',
    office: 'Ufficio nazionale di statistica del Regno Unito',
    licence: 'Open Government Licence v3.0',
    example: {
      question: 'Qual è il tasso di inflazione nel Regno Unito?',
      answer:
        'Nei 12 mesi fino a ottobre 2026 i prezzi al consumo nel Regno Unito sono aumentati del 3,6%. A novembre 2025 l’aumento annuo era del 3,2%.',
      highlight: '3,6%',
      seriesLabel: consumerPrices
    }
  },
  be: {
    name: 'Belgio',
    office: 'Statbel, l’ufficio statistico belga',
    licence: 'CC BY 4.0',
    example: {
      question: 'Qual è il tasso di inflazione in Belgio?',
      answer:
        'Nei 12 mesi fino a ottobre 2026 i prezzi al consumo in Belgio (IPCA) sono aumentati del 5,2%. A novembre 2025 l’aumento annuo era del 2,6%.',
      highlight: '5,2%',
      seriesLabel: 'Prezzi al consumo (IPCA), variazione su 12 mesi, %'
    }
  },
  cz: {
    name: 'Repubblica Ceca',
    office: 'Ufficio statistico ceco',
    licence: 'CC BY 4.0',
    example: {
      question: 'Qual è il tasso di inflazione nella Repubblica Ceca?',
      answer:
        'Nei 12 mesi fino a ottobre 2026 i prezzi al consumo nella Repubblica Ceca sono aumentati del 2,4%. A novembre 2025 l’aumento annuo era del 2,1%.',
      highlight: '2,4%',
      seriesLabel: consumerPrices
    }
  },
  lt: {
    name: 'Lituania',
    office: 'Agenzia statale dei dati (Statistics Lithuania)',
    licence:
      'Riutilizzo libero con citazione della fonte e della data di consultazione',
    example: {
      question: 'Qual è il tasso di inflazione in Lituania?',
      answer:
        'Nei 12 mesi fino a ottobre 2026 i prezzi al consumo in Lituania sono aumentati del 6,7%. A novembre 2025 l’aumento annuo era del 3,8%.',
      highlight: '6,7%',
      seriesLabel: consumerPrices
    }
  },
  br: {
    name: 'Brasile',
    office: 'Istituto brasiliano di geografia e statistica',
    licence: 'Dati aperti, uso libero con citazione della fonte',
    example: {
      question: 'Qual è il tasso di inflazione in Brasile?',
      answer:
        'Nei 12 mesi fino a ottobre 2026 i prezzi al consumo in Brasile (IPCA) sono aumentati del 4,63%. A novembre 2025 l’aumento annuo era del 4,46%.',
      highlight: '4,63%',
      seriesLabel: 'Prezzi al consumo (IPCA), variazione su 12 mesi, %'
    }
  },
  pl: {
    name: 'Polonia',
    office: 'Ufficio centrale di statistica della Polonia',
    licence: 'CC BY 4.0',
    example: {
      question: 'Qual è il tasso di disoccupazione in Polonia?',
      answer:
        'A ottobre 2026 il tasso di disoccupazione registrata in Polonia era del 5,8%. A ottobre 2025 era del 5,6%.',
      highlight: '5,8%',
      seriesLabel: 'Tasso di disoccupazione registrata, %'
    }
  },
  ch: {
    name: 'Svizzera',
    office: 'Ufficio federale di statistica',
    licence: 'Uso libero, indicazione della fonte obbligatoria',
    example: {
      question: 'Quante persone vivono in Svizzera?',
      answer:
        'A fine 2025 la Svizzera contava 9.127.125 residenti permanenti. A fine 2024 erano 9.051.029.',
      highlight: '9.127.125',
      seriesLabel: 'Popolazione residente permanente, persone'
    }
  }
};
