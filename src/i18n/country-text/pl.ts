import type { CountryText } from '@/data/country-text';

const inflation = 'Inflacja roczna, %';
const consumerPrices = 'Ceny konsumpcyjne, zmiana w ciągu 12 miesięcy, %';
const unemployment = 'Stopa bezrobocia, %';
const unemploymentSa = 'Stopa bezrobocia, dane wyrównane sezonowo, %';
const freeReuse = 'Swobodne ponowne wykorzystanie z podaniem źródła';

export const pl: CountryText = {
  si: {
    name: 'Słowenia',
    office: 'Urząd Statystyczny Republiki Słowenii',
    licence: freeReuse,
    example: {
      question: 'Jaka jest obecnie inflacja w Słowenii?',
      answer:
        'W październiku 2026 ceny były o 3,3 % wyższe niż w październiku 2025. Najwyższa inflacja, 3,6 %, wystąpiła w maju i czerwcu.',
      highlight: '3,3 %',
      seriesLabel: inflation
    }
  },
  no: {
    name: 'Norwegia',
    office: 'Norweski Urząd Statystyczny',
    licence: 'CC BY 4.0',
    example: {
      question: 'Jak zmieniały się ceny mieszkań w Norwegii?',
      answer:
        'W III kwartale 2026 indeks cen mieszkań na rynku wtórnym w Norwegii wyniósł 158,3 (2015 = 100). W III kwartale 2025 wynosił 153,2.',
      highlight: '158,3',
      seriesLabel: 'Indeks cen mieszkań na rynku wtórnym (2015 = 100)'
    }
  },
  ee: {
    name: 'Estonia',
    office: 'Estoński Urząd Statystyczny',
    licence: 'CC BY-SA 4.0',
    example: {
      question: 'Ile wynosi przeciętne miesięczne wynagrodzenie w Estonii?',
      answer:
        'W II kwartale 2026 przeciętne miesięczne wynagrodzenie brutto w Estonii wyniosło 2243 €. W II kwartale 2025 wynosiło 2126 €.',
      highlight: '2243 €',
      seriesLabel: 'Przeciętne miesięczne wynagrodzenie brutto, €'
    }
  },
  fo: {
    name: 'Wyspy Owcze',
    office: 'Urząd Statystyczny Wysp Owczych',
    licence: 'CC BY 4.0',
    example: {
      question: 'Jaka jest obecnie inflacja na Wyspach Owczych?',
      answer:
        'W sierpniu 2026 ceny były o 2,5 % wyższe niż w sierpniu 2025. W lutym 2026 były o 0,2 % niższe niż rok wcześniej.',
      highlight: '2,5 %',
      seriesLabel: inflation
    }
  },
  fi: {
    name: 'Finlandia',
    office: 'Fiński Urząd Statystyczny',
    licence: 'CC BY 4.0',
    example: {
      question: 'Jak wysokie jest bezrobocie w Finlandii?',
      answer:
        'We wrześniu 2026 stopa bezrobocia w Finlandii (trend) wyniosła 10,5 %. We wrześniu 2025 wynosiła 10,0 %.',
      highlight: '10,5 %',
      seriesLabel: 'Stopa bezrobocia, trend, %'
    }
  },
  se: {
    name: 'Szwecja',
    office: 'Szwedzki Urząd Statystyczny',
    licence: 'CC0',
    example: {
      question: 'Ile osób mieszka w Szwecji?',
      answer:
        'W sierpniu 2026 Szwecja liczyła 10 621 103 mieszkańców. W sierpniu 2025 liczyła 10 605 098.',
      highlight: '10 621 103',
      seriesLabel: 'Liczba ludności, osoby'
    }
  },
  dk: {
    name: 'Dania',
    office: 'Duński Urząd Statystyczny',
    licence: 'CC BY 4.0',
    example: {
      question: 'Ile osób jest bezrobotnych w Danii?',
      answer:
        'We wrześniu 2026 w Danii było 83 055 bezrobotnych netto (dane wyrównane sezonowo). We wrześniu 2025 było ich 77 523.',
      highlight: '83 055',
      seriesLabel: 'Bezrobotni netto, dane wyrównane sezonowo, osoby'
    }
  },
  nl: {
    name: 'Niderlandy',
    office: 'Centralne Biuro Statystyczne Niderlandów',
    licence: 'CC BY 4.0',
    example: {
      question: 'Ile osób mieszka w Niderlandach?',
      answer:
        'Pod koniec września 2026 Niderlandy liczyły 18 192 693 mieszkańców. Rok wcześniej liczyły 18 122 384.',
      highlight: '18 192 693',
      seriesLabel: 'Liczba ludności na koniec miesiąca, osoby'
    }
  },
  eu: {
    name: 'UE i EFTA',
    office: 'Eurostat, urząd statystyczny Unii Europejskiej',
    licence: freeReuse,
    example: {
      question: 'Jaka jest stopa bezrobocia w UE?',
      answer:
        'We wrześniu 2026 stopa bezrobocia w UE wyniosła 6,2 % (dane wyrównane sezonowo). We wrześniu 2025 wynosiła 6,0 %.',
      highlight: '6,2 %',
      seriesLabel: 'Stopa bezrobocia w UE-27, dane wyrównane sezonowo, %'
    }
  },
  ca: {
    name: 'Kanada',
    office: 'Urząd Statystyczny Kanady',
    licence: 'Licencja otwarta',
    example: {
      question: 'Jaka jest stopa bezrobocia w Kanadzie?',
      answer:
        'We wrześniu 2026 stopa bezrobocia w Kanadzie wyniosła 6,5 % (dane wyrównane sezonowo). We wrześniu 2025 wynosiła 7,1 %.',
      highlight: '6,5 %',
      seriesLabel: unemploymentSa
    }
  },
  is: {
    name: 'Islandia',
    office: 'Islandzki Urząd Statystyczny',
    licence: 'CC BY 4.0',
    example: {
      question: 'Jak szybko rosną płace na Islandii?',
      answer:
        'We wrześniu 2026 płace na Islandii były o 5,6 % wyższe niż rok wcześniej. We wrześniu 2025 roczny wzrost wyniósł 7,8 %.',
      highlight: '5,6 %',
      seriesLabel: 'Indeks płac, zmiana roczna, %'
    }
  },
  hr: {
    name: 'Chorwacja',
    office: 'Chorwacki Urząd Statystyczny',
    licence: 'Licencja otwarta (Chorwacja)',
    example: {
      question: 'Ilu turystów przyjechało do Chorwacji w sierpniu?',
      answer:
        'W sierpniu 2026 w komercyjnych obiektach noclegowych w Chorwacji odnotowano 4 823 649 przyjazdów turystów. W sierpniu 2025 było ich 4 714 658.',
      highlight: '4 823 649',
      seriesLabel: 'Przyjazdy turystów, osoby'
    }
  },
  ie: {
    name: 'Irlandia',
    office: 'Centralny Urząd Statystyczny Irlandii',
    licence: 'CC BY 4.0',
    example: {
      question: 'Jak szybko rosną ceny nieruchomości w Irlandii?',
      answer:
        'Ceny nieruchomości mieszkalnych w Irlandii wzrosły o 5,1 % w ciągu 12 miesięcy do sierpnia 2026. W sierpniu 2025 roczny wzrost wyniósł 7,5 %.',
      highlight: '5,1 %',
      seriesLabel:
        'Ceny nieruchomości mieszkalnych, zmiana w ciągu 12 miesięcy, %'
    }
  },
  au: {
    name: 'Australia',
    office: 'Australijskie Biuro Statystyczne',
    licence: 'CC BY 4.0',
    example: {
      question: 'Jak szybko rosną ceny w Australii?',
      answer:
        'Ceny konsumpcyjne w Australii wzrosły o 4,3 % w ciągu 12 miesięcy do września 2026. We wrześniu 2025 roczny wzrost wyniósł 3,6 %.',
      highlight: '4,3 %',
      seriesLabel: consumerPrices
    }
  },
  ax: {
    name: 'Wyspy Alandzkie',
    office: 'Alandzki Urząd Statystyki i Badań',
    licence: 'CC BY 4.0',
    example: {
      question: 'Jaka jest obecnie inflacja na Wyspach Alandzkich?',
      answer:
        'Ceny konsumpcyjne na Wyspach Alandzkich wzrosły o 2,5 % w ciągu 12 miesięcy do października 2026. W listopadzie 2025 były o 0,8 % niższe niż rok wcześniej.',
      highlight: '2,5 %',
      seriesLabel: consumerPrices
    }
  },
  mk: {
    name: 'Macedonia Północna',
    office: 'Państwowy Urząd Statystyczny Republiki Macedonii Północnej',
    licence: freeReuse,
    example: {
      question: 'Jaka jest inflacja w Macedonii Północnej?',
      answer:
        'Ceny konsumpcyjne w Macedonii Północnej wzrosły o 3,3 % w ciągu 12 miesięcy do października 2026. W kwietniu 2026 roczny wzrost wyniósł 5,7 %.',
      highlight: '3,3 %',
      seriesLabel: consumerPrices
    }
  },
  xk: {
    name: 'Kosowo',
    office: 'Kosowska Agencja Statystyczna',
    licence: freeReuse,
    example: {
      question: 'Jaka jest inflacja w Kosowie?',
      answer:
        'Ceny konsumpcyjne w Kosowie (HICP) wzrosły o 6,7 % w ciągu 12 miesięcy do marca 2026. W kwietniu 2025 roczny wzrost wyniósł 3,0 %.',
      highlight: '6,7 %',
      seriesLabel: 'Ceny konsumpcyjne (HICP), zmiana w ciągu 12 miesięcy, %'
    }
  },
  md: {
    name: 'Mołdawia',
    office: 'Krajowe Biuro Statystyczne Republiki Mołdawii',
    licence: 'CC BY 4.0',
    example: {
      question: 'Jak szybko rosły ceny w Mołdawii w zeszłym roku?',
      answer:
        'Ceny konsumpcyjne w Mołdawii wzrosły w 2025 roku o 7,8 %. Największy wzrost w ostatnich 12 latach, 28,7 %, odnotowano w 2022 roku.',
      highlight: '7,8 %',
      seriesLabel: 'Ceny konsumpcyjne, zmiana roczna, %'
    }
  },
  lu: {
    name: 'Luksemburg',
    office: 'Krajowy Instytut Statystyki i Badań Ekonomicznych Luksemburga',
    licence: 'CC0 1.0',
    example: {
      question: 'Jaka jest stopa bezrobocia w Luksemburgu?',
      answer:
        'W październiku 2026 stopa bezrobocia w Luksemburgu wyniosła 6,4 % (dane wyrównane sezonowo). W listopadzie 2025 wynosiła 6,2 %.',
      highlight: '6,4 %',
      seriesLabel: unemploymentSa
    }
  },
  es: {
    name: 'Hiszpania',
    office: 'Krajowy Instytut Statystyczny Hiszpanii',
    licence: 'CC BY 4.0',
    example: {
      question: 'Jaka jest stopa bezrobocia w Hiszpanii?',
      answer:
        'W III kwartale 2026 stopa bezrobocia w Hiszpanii wyniosła 10,18 %. W III kwartale 2025 wynosiła 10,45 %.',
      highlight: '10,18 %',
      seriesLabel: unemployment
    }
  },
  pt: {
    name: 'Portugalia',
    office: 'Krajowy Instytut Statystyczny Portugalii',
    licence: 'CC BY 4.0',
    example: {
      question: 'Jaka jest stopa bezrobocia w Portugalii?',
      answer:
        'We wrześniu 2026 stopa bezrobocia w Portugalii wyniosła 5,7 %. W październiku 2025 wynosiła 5,9 %.',
      highlight: '5,7 %',
      seriesLabel: unemployment
    }
  },
  fr: {
    name: 'Francja',
    office: 'Krajowy Instytut Statystyki i Studiów Ekonomicznych',
    licence: 'Licencja otwarta 2.0 (Etalab)',
    example: {
      question: 'Jaka jest inflacja we Francji?',
      answer:
        'Ceny konsumpcyjne we Francji wzrosły o 3,0 % w ciągu 12 miesięcy do września 2026. W październiku 2025 roczny wzrost wyniósł 0,9 %.',
      highlight: '3,0 %',
      seriesLabel: consumerPrices
    }
  },
  gb: {
    name: 'Wielka Brytania',
    office: 'Urząd Statystyki Narodowej',
    licence: 'Open Government Licence v3.0',
    example: {
      question: 'Jaka jest inflacja w Wielkiej Brytanii?',
      answer:
        'Ceny konsumpcyjne w Wielkiej Brytanii wzrosły o 3,6 % w ciągu 12 miesięcy do października 2026. W listopadzie 2025 roczny wzrost wyniósł 3,2 %.',
      highlight: '3,6 %',
      seriesLabel: consumerPrices
    }
  },
  be: {
    name: 'Belgia',
    office: 'Statbel, belgijski urząd statystyczny',
    licence: 'CC BY 4.0',
    example: {
      question: 'Jaka jest inflacja w Belgii?',
      answer:
        'Ceny konsumpcyjne w Belgii (HICP) wzrosły o 5,2 % w ciągu 12 miesięcy do października 2026. W listopadzie 2025 roczny wzrost wyniósł 2,6 %.',
      highlight: '5,2 %',
      seriesLabel: 'Ceny konsumpcyjne (HICP), zmiana w ciągu 12 miesięcy, %'
    }
  },
  cz: {
    name: 'Czechy',
    office: 'Czeski Urząd Statystyczny',
    licence: 'CC BY 4.0',
    example: {
      question: 'Jaka jest inflacja w Czechach?',
      answer:
        'Ceny konsumpcyjne w Czechach wzrosły o 2,4 % w ciągu 12 miesięcy do października 2026. W listopadzie 2025 roczny wzrost wyniósł 2,1 %.',
      highlight: '2,4 %',
      seriesLabel: consumerPrices
    }
  },
  lt: {
    name: 'Litwa',
    office: 'Państwowa Agencja Danych (Litewski Urząd Statystyczny)',
    licence: 'Swobodne ponowne wykorzystanie z podaniem źródła i daty pobrania',
    example: {
      question: 'Jaka jest inflacja na Litwie?',
      answer:
        'Ceny konsumpcyjne na Litwie wzrosły o 6,7 % w ciągu 12 miesięcy do października 2026. W listopadzie 2025 roczny wzrost wyniósł 3,8 %.',
      highlight: '6,7 %',
      seriesLabel: consumerPrices
    }
  },
  br: {
    name: 'Brazylia',
    office: 'Brazylijski Instytut Geografii i Statystyki',
    licence: 'Otwarte dane, swobodne wykorzystanie z podaniem źródła',
    example: {
      question: 'Jaka jest inflacja w Brazylii?',
      answer:
        'Ceny konsumpcyjne w Brazylii (IPCA) wzrosły o 4,63 % w ciągu 12 miesięcy do października 2026. W listopadzie 2025 roczny wzrost wyniósł 4,46 %.',
      highlight: '4,63 %',
      seriesLabel: 'Ceny konsumpcyjne (IPCA), zmiana w ciągu 12 miesięcy, %'
    }
  },
  pl: {
    name: 'Polska',
    office: 'Główny Urząd Statystyczny',
    licence: 'CC BY 4.0',
    example: {
      question: 'Jaka jest stopa bezrobocia w Polsce?',
      answer:
        'W październiku 2026 stopa bezrobocia rejestrowanego w Polsce wyniosła 5,8 %. W październiku 2025 wynosiła 5,6 %.',
      highlight: '5,8 %',
      seriesLabel: 'Stopa bezrobocia rejestrowanego, %'
    }
  },
  ch: {
    name: 'Szwajcaria',
    office: 'Federalny Urząd Statystyczny Szwajcarii',
    licence: 'Swobodne użycie, wymagane podanie źródła',
    example: {
      question: 'Ile osób mieszka w Szwajcarii?',
      answer:
        'Na koniec 2025 roku Szwajcaria miała 9 127 125 stałych mieszkańców. Na koniec 2024 roku było ich 9 051 029.',
      highlight: '9 127 125',
      seriesLabel: 'Ludność stała, osoby'
    }
  }
};
