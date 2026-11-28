import type { CountryText } from '@/data/country-text';

const inflation = 'Metinė infliacija, %';
const consumerPrices = 'Vartojimo kainos, 12 mėnesių pokytis, %';
const consumerPricesHicp = 'Vartojimo kainos (SVKI), 12 mėnesių pokytis, %';
const unemploymentSa = 'Nedarbo lygis, sezoniškai pakoreguotas, %';
const unemployment = 'Nedarbo lygis, %';
const freeReuse = 'Laisvas pakartotinis naudojimas nurodant šaltinį';

export const lt: CountryText = {
  si: {
    name: 'Slovėnija',
    office: 'Slovėnijos Respublikos statistikos tarnyba',
    licence: freeReuse,
    example: {
      question: 'Kokie naujausi infliacijos duomenys Slovėnijoje?',
      answer:
        '2026 m. spalį kainos buvo 3,3 % didesnės nei 2025 m. spalį. Infliacija buvo didžiausia gegužę ir birželį – 3,6 %.',
      highlight: '3,3 %',
      seriesLabel: inflation
    }
  },
  no: {
    name: 'Norvegija',
    office: 'Norvegijos statistikos tarnyba',
    licence: 'CC BY 4.0',
    example: {
      question: 'Kaip kito būsto kainos Norvegijoje?',
      answer:
        '2026 m. III ketvirtį esamų būstų kainų indeksas Norvegijoje buvo 158,3 (2015 = 100). 2025 m. III ketvirtį jis siekė 153,2.',
      highlight: '158,3',
      seriesLabel: 'Esamų būstų kainų indeksas (2015 = 100)'
    }
  },
  ee: {
    name: 'Estija',
    office: 'Estijos statistikos tarnyba',
    licence: 'CC BY-SA 4.0',
    example: {
      question: 'Koks vidutinis mėnesinis darbo užmokestis Estijoje?',
      answer:
        '2026 m. II ketvirtį vidutinis mėnesinis bruto darbo užmokestis Estijoje buvo 2 243 €. 2025 m. II ketvirtį jis siekė 2 126 €.',
      highlight: '2 243 €',
      seriesLabel: 'Vidutinis mėnesinis bruto darbo užmokestis, €'
    }
  },
  fo: {
    name: 'Farerų Salos',
    office: 'Farerų Salų statistikos tarnyba',
    licence: 'CC BY 4.0',
    example: {
      question: 'Kokie naujausi infliacijos duomenys Farerų Salose?',
      answer:
        '2026 m. rugpjūtį kainos buvo 2,5 % didesnės nei 2025 m. rugpjūtį. 2026 m. vasarį jos buvo 0,2 % mažesnės nei prieš metus.',
      highlight: '2,5 %',
      seriesLabel: inflation
    }
  },
  fi: {
    name: 'Suomija',
    office: 'Suomijos statistikos tarnyba',
    licence: 'CC BY 4.0',
    example: {
      question: 'Koks nedarbo lygis Suomijoje?',
      answer:
        '2026 m. rugsėjį nedarbo lygis Suomijoje (tendencijos duomenys) buvo 10,5 %. 2025 m. rugsėjį jis siekė 10,0 %.',
      highlight: '10,5 %',
      seriesLabel: 'Nedarbo lygis, tendencija, %'
    }
  },
  se: {
    name: 'Švedija',
    office: 'Švedijos statistikos tarnyba',
    licence: 'CC0',
    example: {
      question: 'Kiek žmonių gyvena Švedijoje?',
      answer:
        '2026 m. rugpjūtį Švedijoje buvo 10 621 103 gyventojai. 2025 m. rugpjūtį jų buvo 10 605 098.',
      highlight: '10 621 103',
      seriesLabel: 'Gyventojų skaičius, asmenys'
    }
  },
  dk: {
    name: 'Danija',
    office: 'Danijos statistikos tarnyba',
    licence: 'CC BY 4.0',
    example: {
      question: 'Kiek bedarbių yra Danijoje?',
      answer:
        '2026 m. rugsėjį grynasis bedarbių skaičius Danijoje buvo 83 055 (sezoniškai pakoreguoti duomenys). 2025 m. rugsėjį jis siekė 77 523.',
      highlight: '83 055',
      seriesLabel:
        'Grynasis bedarbių skaičius, sezoniškai pakoreguotas, asmenys'
    }
  },
  nl: {
    name: 'Nyderlandai',
    office: 'Nyderlandų statistikos tarnyba',
    licence: 'CC BY 4.0',
    example: {
      question: 'Kiek žmonių gyvena Nyderlanduose?',
      answer:
        '2026 m. rugsėjo pabaigoje Nyderlanduose buvo 18 192 693 gyventojai. Prieš metus jų buvo 18 122 384.',
      highlight: '18 192 693',
      seriesLabel: 'Gyventojų skaičius mėnesio pabaigoje, asmenys'
    }
  },
  eu: {
    name: 'ES ir ELPA',
    office: 'Eurostatas, Europos Sąjungos statistikos tarnyba',
    licence: freeReuse,
    example: {
      question: 'Koks nedarbo lygis ES?',
      answer:
        '2026 m. rugsėjį ES nedarbo lygis buvo 6,2 % (sezoniškai pakoreguoti duomenys). 2025 m. rugsėjį jis siekė 6,0 %.',
      highlight: '6,2 %',
      seriesLabel: 'ES-27 nedarbo lygis, sezoniškai pakoreguotas, %'
    }
  },
  ca: {
    name: 'Kanada',
    office: 'Kanados statistikos tarnyba',
    licence: 'Atviroji licencija',
    example: {
      question: 'Koks nedarbo lygis Kanadoje?',
      answer:
        '2026 m. rugsėjį nedarbo lygis Kanadoje buvo 6,5 % (sezoniškai pakoreguoti duomenys). 2025 m. rugsėjį jis siekė 7,1 %.',
      highlight: '6,5 %',
      seriesLabel: unemploymentSa
    }
  },
  is: {
    name: 'Islandija',
    office: 'Islandijos statistikos tarnyba',
    licence: 'CC BY 4.0',
    example: {
      question: 'Kaip sparčiai Islandijoje auga darbo užmokestis?',
      answer:
        '2026 m. rugsėjį darbo užmokestis Islandijoje buvo 5,6 % didesnis nei prieš metus. 2025 m. rugsėjį metinis padidėjimas siekė 7,8 %.',
      highlight: '5,6 %',
      seriesLabel: 'Darbo užmokesčio indeksas, metinis pokytis, %'
    }
  },
  hr: {
    name: 'Kroatija',
    office: 'Kroatijos statistikos biuras',
    licence: 'Atviroji licencija (Kroatija)',
    example: {
      question: 'Kiek turistų atvyko į Kroatiją rugpjūtį?',
      answer:
        '2026 m. rugpjūtį turistų atvykimų į Kroatijos komercinio apgyvendinimo įstaigas skaičius siekė 4 823 649. 2025 m. rugpjūtį jis buvo 4 714 658.',
      highlight: '4 823 649',
      seriesLabel: 'Turistų atvykimai, asmenys'
    }
  },
  ie: {
    name: 'Airija',
    office: 'Airijos centrinė statistikos tarnyba',
    licence: 'CC BY 4.0',
    example: {
      question: 'Kaip sparčiai Airijoje kyla nekilnojamojo turto kainos?',
      answer:
        'Per 12 mėnesių iki 2026 m. rugpjūčio gyvenamojo nekilnojamojo turto kainos Airijoje padidėjo 5,1 %. 2025 m. rugpjūtį metinis padidėjimas buvo 7,5 %.',
      highlight: '5,1 %',
      seriesLabel: 'Nekilnojamojo turto kainos, 12 mėnesių pokytis, %'
    }
  },
  au: {
    name: 'Australija',
    office: 'Australijos statistikos biuras',
    licence: 'CC BY 4.0',
    example: {
      question: 'Kaip sparčiai Australijoje kyla kainos?',
      answer:
        'Per 12 mėnesių iki 2026 m. rugsėjo vartojimo kainos Australijoje padidėjo 4,3 %. 2025 m. rugsėjį metinis padidėjimas buvo 3,6 %.',
      highlight: '4,3 %',
      seriesLabel: consumerPrices
    }
  },
  ax: {
    name: 'Alandų Salos',
    office: 'Alandų Salų statistikos ir tyrimų tarnyba',
    licence: 'CC BY 4.0',
    example: {
      question: 'Kokie naujausi infliacijos duomenys Alandų Salose?',
      answer:
        'Per 12 mėnesių iki 2026 m. spalio vartojimo kainos Alandų Salose padidėjo 2,5 %. 2025 m. lapkritį jos buvo 0,8 % mažesnės nei prieš metus.',
      highlight: '2,5 %',
      seriesLabel: consumerPrices
    }
  },
  mk: {
    name: 'Šiaurės Makedonija',
    office: 'Šiaurės Makedonijos Respublikos valstybinė statistikos tarnyba',
    licence: freeReuse,
    example: {
      question: 'Kokia infliacija Šiaurės Makedonijoje?',
      answer:
        'Per 12 mėnesių iki 2026 m. spalio vartojimo kainos Šiaurės Makedonijoje padidėjo 3,3 %. 2026 m. balandį metinis padidėjimas buvo 5,7 %.',
      highlight: '3,3 %',
      seriesLabel: consumerPrices
    }
  },
  xk: {
    name: 'Kosovas',
    office: 'Kosovo statistikos agentūra',
    licence: freeReuse,
    example: {
      question: 'Kokia infliacija Kosove?',
      answer:
        'Per 12 mėnesių iki 2026 m. kovo vartojimo kainos Kosove (SVKI) padidėjo 6,7 %. 2025 m. balandį metinis padidėjimas buvo 3,0 %.',
      highlight: '6,7 %',
      seriesLabel: consumerPricesHicp
    }
  },
  md: {
    name: 'Moldova',
    office: 'Moldovos Respublikos nacionalinis statistikos biuras',
    licence: 'CC BY 4.0',
    example: {
      question: 'Kaip sparčiai Moldovoje kilo kainos praėjusiais metais?',
      answer:
        '2025 m. vartojimo kainos Moldovoje padidėjo 7,8 %. Per pastaruosius 12 metų didžiausias padidėjimas buvo 28,7 % – 2022 m.',
      highlight: '7,8 %',
      seriesLabel: 'Vartojimo kainos, metinis pokytis, %'
    }
  },
  lu: {
    name: 'Liuksemburgas',
    office:
      'Liuksemburgo nacionalinis statistikos ir ekonominių tyrimų institutas',
    licence: 'CC0 1.0',
    example: {
      question: 'Koks nedarbo lygis Liuksemburge?',
      answer:
        '2026 m. spalį sezoniškai pakoreguotas nedarbo lygis Liuksemburge buvo 6,4 %. 2025 m. lapkritį jis siekė 6,2 %.',
      highlight: '6,4 %',
      seriesLabel: unemploymentSa
    }
  },
  es: {
    name: 'Ispanija',
    office: 'Ispanijos nacionalinis statistikos institutas',
    licence: 'CC BY 4.0',
    example: {
      question: 'Koks nedarbo lygis Ispanijoje?',
      answer:
        '2026 m. III ketvirtį nedarbo lygis Ispanijoje buvo 10,18 %. 2025 m. III ketvirtį jis siekė 10,45 %.',
      highlight: '10,18 %',
      seriesLabel: unemployment
    }
  },
  pt: {
    name: 'Portugalija',
    office: 'Portugalijos statistikos tarnyba',
    licence: 'CC BY 4.0',
    example: {
      question: 'Koks nedarbo lygis Portugalijoje?',
      answer:
        '2026 m. rugsėjį nedarbo lygis Portugalijoje buvo 5,7 %. 2025 m. spalį jis siekė 5,9 %.',
      highlight: '5,7 %',
      seriesLabel: unemployment
    }
  },
  fr: {
    name: 'Prancūzija',
    office: 'Nacionalinis statistikos ir ekonominių tyrimų institutas',
    licence: 'Atviroji licencija 2.0 (Etalab)',
    example: {
      question: 'Kokia infliacija Prancūzijoje?',
      answer:
        'Per 12 mėnesių iki 2026 m. rugsėjo vartojimo kainos Prancūzijoje padidėjo 3,0 %. 2025 m. spalį metinis padidėjimas buvo 0,9 %.',
      highlight: '3,0 %',
      seriesLabel: consumerPrices
    }
  },
  gb: {
    name: 'Jungtinė Karalystė',
    office: 'Nacionalinės statistikos tarnyba',
    licence: 'Open Government Licence v3.0',
    example: {
      question: 'Kokia infliacija Jungtinėje Karalystėje?',
      answer:
        'Per 12 mėnesių iki 2026 m. spalio vartojimo kainos Jungtinėje Karalystėje padidėjo 3,6 %. 2025 m. lapkritį metinis padidėjimas buvo 3,2 %.',
      highlight: '3,6 %',
      seriesLabel: consumerPrices
    }
  },
  be: {
    name: 'Belgija',
    office: 'Statbel, Belgijos statistikos tarnyba',
    licence: 'CC BY 4.0',
    example: {
      question: 'Kokia infliacija Belgijoje?',
      answer:
        'Per 12 mėnesių iki 2026 m. spalio vartojimo kainos Belgijoje (SVKI) padidėjo 5,2 %. 2025 m. lapkritį metinis padidėjimas buvo 2,6 %.',
      highlight: '5,2 %',
      seriesLabel: consumerPricesHicp
    }
  },
  cz: {
    name: 'Čekija',
    office: 'Čekijos statistikos tarnyba',
    licence: 'CC BY 4.0',
    example: {
      question: 'Kokia infliacija Čekijoje?',
      answer:
        'Per 12 mėnesių iki 2026 m. spalio vartojimo kainos Čekijoje padidėjo 2,4 %. 2025 m. lapkritį metinis padidėjimas buvo 2,1 %.',
      highlight: '2,4 %',
      seriesLabel: consumerPrices
    }
  },
  lt: {
    name: 'Lietuva',
    office: 'Valstybės duomenų agentūra',
    licence:
      'Laisvas pakartotinis naudojimas nurodant šaltinį ir duomenų gavimo datą',
    example: {
      question: 'Kokia infliacija Lietuvoje?',
      answer:
        'Per 12 mėnesių iki 2026 m. spalio vartojimo kainos Lietuvoje padidėjo 6,7 %. 2025 m. lapkritį metinis padidėjimas buvo 3,8 %.',
      highlight: '6,7 %',
      seriesLabel: consumerPrices
    }
  },
  br: {
    name: 'Brazilija',
    office: 'Brazilijos geografijos ir statistikos institutas',
    licence: 'Atvirieji duomenys, laisvas naudojimas nurodant šaltinį',
    example: {
      question: 'Kokia infliacija Brazilijoje?',
      answer:
        'Per 12 mėnesių iki 2026 m. spalio vartojimo kainos Brazilijoje (IPCA) padidėjo 4,63 %. 2025 m. lapkritį metinis padidėjimas buvo 4,46 %.',
      highlight: '4,63 %',
      seriesLabel: 'Vartojimo kainos (IPCA), 12 mėnesių pokytis, %'
    }
  },
  pl: {
    name: 'Lenkija',
    office: 'Lenkijos statistikos tarnyba',
    licence: 'CC BY 4.0',
    example: {
      question: 'Koks nedarbo lygis Lenkijoje?',
      answer:
        '2026 m. spalį registruotasis nedarbo lygis Lenkijoje buvo 5,8 %. 2025 m. spalį jis siekė 5,6 %.',
      highlight: '5,8 %',
      seriesLabel: 'Registruotasis nedarbo lygis, %'
    }
  },
  ch: {
    name: 'Šveicarija',
    office: 'Šveicarijos federalinė statistikos tarnyba',
    licence: 'Laisvas naudojimas, būtina nurodyti šaltinį',
    example: {
      question: 'Kiek žmonių gyvena Šveicarijoje?',
      answer:
        '2025 m. pabaigoje Šveicarijoje buvo 9 127 125 nuolatinių gyventojų. 2024 m. pabaigoje jų buvo 9 051 029.',
      highlight: '9 127 125',
      seriesLabel: 'Nuolatiniai gyventojai, asmenys'
    }
  }
};
