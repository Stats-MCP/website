import type { CountryText } from '@/data/country-text';

const inflation = 'Inflația anuală, %';
const consumerPrices = 'Prețurile de consum, variație pe 12 luni, %';
const freeReuse = 'Reutilizare liberă cu menționarea sursei';

export const ro: CountryText = {
  si: {
    name: 'Slovenia',
    office: 'Oficiul de Statistică al Republicii Slovenia',
    licence: freeReuse,
    example: {
      question: 'Care este cea mai recentă rată a inflației în Slovenia?',
      answer:
        'În octombrie 2026, prețurile au fost cu 3,3 % mai mari decât în octombrie 2025. Inflația a atins un maxim de 3,6 % în mai și iunie.',
      highlight: '3,3 %',
      seriesLabel: inflation
    }
  },
  no: {
    name: 'Norvegia',
    office: 'Oficiul de Statistică al Norvegiei',
    licence: 'CC BY 4.0',
    example: {
      question: 'Cum au evoluat prețurile locuințelor în Norvegia?',
      answer:
        'Indicele prețurilor locuințelor existente din Norvegia a fost de 158,3 în trimestrul III 2026 (2015 = 100). În trimestrul III 2025, era de 153,2.',
      highlight: '158,3',
      seriesLabel: 'Indicele prețurilor locuințelor existente (2015 = 100)'
    }
  },
  ee: {
    name: 'Estonia',
    office: 'Oficiul de Statistică al Estoniei',
    licence: 'CC BY-SA 4.0',
    example: {
      question: 'Care este salariul mediu lunar în Estonia?',
      answer:
        'Salariul mediu lunar brut în Estonia a fost de 2.243 € în trimestrul II 2026. În trimestrul II 2025, era de 2.126 €.',
      highlight: '2.243 €',
      seriesLabel: 'Salariul mediu lunar brut, €'
    }
  },
  fo: {
    name: 'Insulele Feroe',
    office: 'Oficiul de Statistică al Insulelor Feroe',
    licence: 'CC BY 4.0',
    example: {
      question: 'Care este cea mai recentă rată a inflației în Insulele Feroe?',
      answer:
        'În august 2026, prețurile au fost cu 2,5 % mai mari decât în august 2025. În februarie 2026, erau cu 0,2 % mai mici decât cu un an înainte.',
      highlight: '2,5 %',
      seriesLabel: inflation
    }
  },
  fi: {
    name: 'Finlanda',
    office: 'Oficiul de Statistică al Finlandei',
    licence: 'CC BY 4.0',
    example: {
      question: 'Cât de mare este șomajul în Finlanda?',
      answer:
        'Rata șomajului (trend) în Finlanda a fost de 10,5 % în septembrie 2026. În septembrie 2025, era de 10,0 %.',
      highlight: '10,5 %',
      seriesLabel: 'Rata șomajului, trend, %'
    }
  },
  se: {
    name: 'Suedia',
    office: 'Oficiul de Statistică al Suediei',
    licence: 'CC0',
    example: {
      question: 'Câți locuitori are Suedia?',
      answer:
        'Suedia avea 10.621.103 locuitori în august 2026. În august 2025, avea 10.605.098.',
      highlight: '10.621.103',
      seriesLabel: 'Populația, persoane'
    }
  },
  dk: {
    name: 'Danemarca',
    office: 'Oficiul de Statistică al Danemarcei',
    licence: 'CC BY 4.0',
    example: {
      question: 'Câte persoane sunt în șomaj în Danemarca?',
      answer:
        'În septembrie 2026, Danemarca avea 83.055 de șomeri neți, în serie ajustată sezonier. În septembrie 2025, numărul lor era de 77.523.',
      highlight: '83.055',
      seriesLabel: 'Șomeri neți, ajustat sezonier, persoane'
    }
  },
  nl: {
    name: 'Țările de Jos',
    office: 'Oficiul de Statistică al Țărilor de Jos',
    licence: 'CC BY 4.0',
    example: {
      question: 'Câți locuitori au Țările de Jos?',
      answer:
        'Țările de Jos aveau 18.192.693 de locuitori la sfârșitul lunii septembrie 2026. Cu un an înainte, aveau 18.122.384.',
      highlight: '18.192.693',
      seriesLabel: 'Populația la sfârșitul lunii, persoane'
    }
  },
  eu: {
    name: 'UE și AELS',
    office: 'Eurostat, oficiul de statistică al Uniunii Europene',
    licence: freeReuse,
    example: {
      question: 'Care este rata șomajului în UE?',
      answer:
        'Rata șomajului în UE a fost de 6,2 % în septembrie 2026, în serie ajustată sezonier. În septembrie 2025, era de 6,0 %.',
      highlight: '6,2 %',
      seriesLabel: 'Rata șomajului UE27, ajustată sezonier, %'
    }
  },
  ca: {
    name: 'Canada',
    office: 'Statistics Canada',
    licence: 'Licență deschisă',
    example: {
      question: 'Care este rata șomajului în Canada?',
      answer:
        'Rata șomajului în Canada a fost de 6,5 % în septembrie 2026, în serie ajustată sezonier. În septembrie 2025, era de 7,1 %.',
      highlight: '6,5 %',
      seriesLabel: 'Rata șomajului, ajustată sezonier, %'
    }
  },
  is: {
    name: 'Islanda',
    office: 'Oficiul de Statistică al Islandei',
    licence: 'CC BY 4.0',
    example: {
      question: 'Cât de repede cresc salariile în Islanda?',
      answer:
        'În septembrie 2026, salariile din Islanda erau cu 5,6 % mai mari decât cu un an înainte. În septembrie 2025, creșterea anuală era de 7,8 %.',
      highlight: '5,6 %',
      seriesLabel: 'Indicele salariilor, variație anuală, %'
    }
  },
  hr: {
    name: 'Croația',
    office: 'Biroul Croat de Statistică',
    licence: 'Licență deschisă (Croația)',
    example: {
      question: 'Câte sosiri de turiști a avut Croația în august?',
      answer:
        'În august 2026, unitățile de cazare comercială din Croația au înregistrat 4.823.649 de sosiri de turiști. În august 2025, au fost 4.714.658.',
      highlight: '4.823.649',
      seriesLabel: 'Sosiri de turiști, persoane'
    }
  },
  ie: {
    name: 'Irlanda',
    office: 'Oficiul Central de Statistică al Irlandei',
    licence: 'CC BY 4.0',
    example: {
      question: 'Cât de repede cresc prețurile imobiliare în Irlanda?',
      answer:
        'Prețurile locuințelor din Irlanda au crescut cu 5,1 % în cele 12 luni până în august 2026. În august 2025, creșterea anuală era de 7,5 %.',
      highlight: '5,1 %',
      seriesLabel: 'Prețurile imobiliare, variație pe 12 luni, %'
    }
  },
  au: {
    name: 'Australia',
    office: 'Biroul Australian de Statistică',
    licence: 'CC BY 4.0',
    example: {
      question: 'Cât de repede cresc prețurile în Australia?',
      answer:
        'Prețurile de consum din Australia au crescut cu 4,3 % în cele 12 luni până în septembrie 2026. În septembrie 2025, creșterea anuală era de 3,6 %.',
      highlight: '4,3 %',
      seriesLabel: consumerPrices
    }
  },
  ax: {
    name: 'Insulele Åland',
    office: 'Oficiul de Statistică și Cercetare din Åland',
    licence: 'CC BY 4.0',
    example: {
      question: 'Care este cea mai recentă rată a inflației în Insulele Åland?',
      answer:
        'Prețurile de consum din Insulele Åland au crescut cu 2,5 % în cele 12 luni până în octombrie 2026. În noiembrie 2025, erau cu 0,8 % mai mici decât cu un an înainte.',
      highlight: '2,5 %',
      seriesLabel: consumerPrices
    }
  },
  mk: {
    name: 'Macedonia de Nord',
    office: 'Oficiul de Stat de Statistică al Republicii Macedonia de Nord',
    licence: freeReuse,
    example: {
      question: 'Care este rata inflației în Macedonia de Nord?',
      answer:
        'Prețurile de consum din Macedonia de Nord au crescut cu 3,3 % în cele 12 luni până în octombrie 2026. În aprilie 2026, creșterea anuală era de 5,7 %.',
      highlight: '3,3 %',
      seriesLabel: consumerPrices
    }
  },
  xk: {
    name: 'Kosovo',
    office: 'Agenția de Statistică din Kosovo',
    licence: freeReuse,
    example: {
      question: 'Care este rata inflației în Kosovo?',
      answer:
        'Prețurile de consum din Kosovo (IAPC) au crescut cu 6,7 % în cele 12 luni până în martie 2026. În aprilie 2025, creșterea anuală era de 3,0 %.',
      highlight: '6,7 %',
      seriesLabel: 'Prețurile de consum (IAPC), variație pe 12 luni, %'
    }
  },
  md: {
    name: 'Republica Moldova',
    office: 'Biroul Național de Statistică al Republicii Moldova',
    licence: 'CC BY 4.0',
    example: {
      question:
        'Cât de mult au crescut prețurile în Republica Moldova anul trecut?',
      answer:
        'Prețurile de consum din Republica Moldova au crescut cu 7,8 % în 2025. Cea mai mare creștere din ultimii 12 ani a fost de 28,7 %, în 2022.',
      highlight: '7,8 %',
      seriesLabel: 'Prețurile de consum, variație anuală, %'
    }
  },
  lu: {
    name: 'Luxemburg',
    office:
      'Institutul Național de Statistică și Studii Economice al Luxemburgului',
    licence: 'CC0 1.0',
    example: {
      question: 'Care este rata șomajului în Luxemburg?',
      answer:
        'Rata șomajului ajustată sezonier în Luxemburg a fost de 6,4 % în octombrie 2026. În noiembrie 2025, era de 6,2 %.',
      highlight: '6,4 %',
      seriesLabel: 'Rata șomajului, ajustată sezonier, %'
    }
  },
  es: {
    name: 'Spania',
    office: 'Institutul Național de Statistică al Spaniei',
    licence: 'CC BY 4.0',
    example: {
      question: 'Care este rata șomajului în Spania?',
      answer:
        'Rata șomajului în Spania a fost de 10,18 % în trimestrul III 2026. În trimestrul III 2025, era de 10,45 %.',
      highlight: '10,18 %',
      seriesLabel: 'Rata șomajului, %'
    }
  },
  pt: {
    name: 'Portugalia',
    office: 'Institutul Național de Statistică al Portugaliei',
    licence: 'CC BY 4.0',
    example: {
      question: 'Care este rata șomajului în Portugalia?',
      answer:
        'Rata șomajului în Portugalia a fost de 5,7 % în septembrie 2026. În octombrie 2025, era de 5,9 %.',
      highlight: '5,7 %',
      seriesLabel: 'Rata șomajului, %'
    }
  },
  fr: {
    name: 'Franța',
    office: 'Institutul Național de Statistică și Studii Economice',
    licence: 'Licență deschisă 2.0 (Etalab)',
    example: {
      question: 'Care este rata inflației în Franța?',
      answer:
        'Prețurile de consum din Franța au crescut cu 3,0 % în cele 12 luni până în septembrie 2026. În octombrie 2025, creșterea anuală era de 0,9 %.',
      highlight: '3,0 %',
      seriesLabel: consumerPrices
    }
  },
  gb: {
    name: 'Regatul Unit',
    office: 'Oficiul pentru Statistici Naționale',
    licence: 'Open Government Licence v3.0',
    example: {
      question: 'Care este rata inflației în Regatul Unit?',
      answer:
        'Prețurile de consum din Regatul Unit au crescut cu 3,6 % în cele 12 luni până în octombrie 2026. În noiembrie 2025, creșterea anuală era de 3,2 %.',
      highlight: '3,6 %',
      seriesLabel: consumerPrices
    }
  },
  be: {
    name: 'Belgia',
    office: 'Statbel, oficiul belgian de statistică',
    licence: 'CC BY 4.0',
    example: {
      question: 'Care este rata inflației în Belgia?',
      answer:
        'Prețurile de consum din Belgia (IAPC) au crescut cu 5,2 % în cele 12 luni până în octombrie 2026. În noiembrie 2025, creșterea anuală era de 2,6 %.',
      highlight: '5,2 %',
      seriesLabel: 'Prețurile de consum (IAPC), variație pe 12 luni, %'
    }
  },
  cz: {
    name: 'Cehia',
    office: 'Oficiul Ceh de Statistică',
    licence: 'CC BY 4.0',
    example: {
      question: 'Care este rata inflației în Cehia?',
      answer:
        'Prețurile de consum din Cehia au crescut cu 2,4 % în cele 12 luni până în octombrie 2026. În noiembrie 2025, creșterea anuală era de 2,1 %.',
      highlight: '2,4 %',
      seriesLabel: consumerPrices
    }
  },
  lt: {
    name: 'Lituania',
    office: 'Agenția de Stat pentru Date (Statistica Lituaniei)',
    licence: 'Reutilizare liberă cu menționarea sursei și a datei accesării',
    example: {
      question: 'Care este rata inflației în Lituania?',
      answer:
        'Prețurile de consum din Lituania au crescut cu 6,7 % în cele 12 luni până în octombrie 2026. În noiembrie 2025, creșterea anuală era de 3,8 %.',
      highlight: '6,7 %',
      seriesLabel: consumerPrices
    }
  },
  br: {
    name: 'Brazilia',
    office: 'Institutul Brazilian de Geografie și Statistică',
    licence: 'Date deschise, utilizare liberă cu menționarea sursei',
    example: {
      question: 'Care este rata inflației în Brazilia?',
      answer:
        'Prețurile de consum din Brazilia (IPCA) au crescut cu 4,63 % în cele 12 luni până în octombrie 2026. În noiembrie 2025, creșterea anuală era de 4,46 %.',
      highlight: '4,63 %',
      seriesLabel: 'Prețurile de consum (IPCA), variație pe 12 luni, %'
    }
  },
  pl: {
    name: 'Polonia',
    office: 'Oficiul Central de Statistică al Poloniei',
    licence: 'CC BY 4.0',
    example: {
      question: 'Care este rata șomajului în Polonia?',
      answer:
        'Rata șomajului înregistrat în Polonia a fost de 5,8 % în octombrie 2026. În octombrie 2025, era de 5,6 %.',
      highlight: '5,8 %',
      seriesLabel: 'Rata șomajului înregistrat, %'
    }
  },
  ch: {
    name: 'Elveția',
    office: 'Oficiul Federal de Statistică al Elveției',
    licence: 'Utilizare liberă, cu indicarea sursei',
    example: {
      question: 'Câți oameni trăiesc în Elveția?',
      answer:
        'La sfârșitul anului 2025, Elveția avea 9.127.125 de rezidenți permanenți. La sfârșitul anului 2024, avea 9.051.029.',
      highlight: '9.127.125',
      seriesLabel: 'Populație rezidentă permanentă, persoane'
    }
  }
};
