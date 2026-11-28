import type { CountryText } from '@/data/country-text';

const inflation = 'Inflacioni vjetor, %';
const freeReuse = 'Ripërdorim i lirë me përmendjen e burimit';
const consumerPrices12 = 'Çmimet e konsumit, ndryshimi 12-mujor, %';
const unemploymentRate = 'Shkalla e papunësisë, %';

export const sq: CountryText = {
  si: {
    name: 'Sllovenia',
    office: 'Zyra e Statistikave e Republikës së Sllovenisë',
    licence: freeReuse,
    example: {
      question: 'Cila është norma më e fundit e inflacionit në Slloveni?',
      answer:
        'Në tetor 2026, çmimet ishin 3,3% më të larta se në tetor 2025. Inflacioni arriti kulmin prej 3,6% në maj dhe qershor.',
      highlight: '3,3%',
      seriesLabel: inflation
    }
  },
  no: {
    name: 'Norvegjia',
    office: 'Zyra e Statistikave e Norvegjisë',
    licence: 'CC BY 4.0',
    example: {
      question: 'Si kanë ndryshuar çmimet e banesave në Norvegji?',
      answer:
        'Indeksi i çmimeve të banesave ekzistuese në Norvegji ishte 158,3 në tremujorin e tretë të vitit 2026 (2015 = 100). Në tremujorin e tretë të vitit 2025, ishte 153,2.',
      highlight: '158,3',
      seriesLabel: 'Indeksi i çmimeve të banesave ekzistuese (2015 = 100)'
    }
  },
  ee: {
    name: 'Estonia',
    office: 'Zyra e Statistikave e Estonisë',
    licence: 'CC BY-SA 4.0',
    example: {
      question: 'Sa është paga mesatare mujore në Estoni?',
      answer:
        'Paga mesatare mujore bruto në Estoni ishte 2243 € në tremujorin e dytë të vitit 2026. Në tremujorin e dytë të vitit 2025, ishte 2126 €.',
      highlight: '2243 €',
      seriesLabel: 'Paga mesatare mujore bruto, €'
    }
  },
  fo: {
    name: 'Ishujt Faroe',
    office: 'Zyra e Statistikave e Ishujve Faroe',
    licence: 'CC BY 4.0',
    example: {
      question: 'Cila është norma më e fundit e inflacionit në Ishujt Faroe?',
      answer:
        'Në gusht 2026, çmimet ishin 2,5% më të larta se në gusht 2025. Në shkurt 2026, ishin 0,2% më të ulëta se një vit më parë.',
      highlight: '2,5%',
      seriesLabel: inflation
    }
  },
  fi: {
    name: 'Finlanda',
    office: 'Zyra e Statistikave e Finlandës',
    licence: 'CC BY 4.0',
    example: {
      question: 'Sa e lartë është papunësia në Finlandë?',
      answer:
        'Shkalla e papunësisë sipas trendit në Finlandë ishte 10,5% në shtator 2026. Në shtator 2025, ishte 10,0%.',
      highlight: '10,5%',
      seriesLabel: 'Shkalla e papunësisë, trendi, %'
    }
  },
  se: {
    name: 'Suedia',
    office: 'Zyra e Statistikave e Suedisë',
    licence: 'CC0',
    example: {
      question: 'Sa njerëz jetojnë në Suedi?',
      answer:
        'Suedia kishte 10 621 103 banorë në gusht 2026. Në gusht 2025, kishte 10 605 098.',
      highlight: '10 621 103',
      seriesLabel: 'Popullsia, persona'
    }
  },
  dk: {
    name: 'Danimarka',
    office: 'Zyra e Statistikave e Danimarkës',
    licence: 'CC BY 4.0',
    example: {
      question: 'Sa njerëz janë të papunë në Danimarkë?',
      answer:
        'Danimarka kishte 83 055 të papunë neto në shtator 2026, sipas të dhënave të rregulluara sezonalisht. Në shtator 2025, numri ishte 77 523.',
      highlight: '83 055',
      seriesLabel: 'Të papunë neto, të rregulluar sezonalisht, persona'
    }
  },
  nl: {
    name: 'Holanda',
    office: 'Zyra e Statistikave e Holandës',
    licence: 'CC BY 4.0',
    example: {
      question: 'Sa njerëz jetojnë në Holandë?',
      answer:
        'Holanda kishte 18 192 693 banorë në fund të shtatorit 2026. Një vit më parë, kishte 18 122 384.',
      highlight: '18 192 693',
      seriesLabel: 'Popullsia në fund të muajit, persona'
    }
  },
  eu: {
    name: 'BE dhe EFTA',
    office: 'Eurostat, zyra statistikore e Bashkimit Evropian',
    licence: freeReuse,
    example: {
      question: 'Sa është shkalla e papunësisë në BE?',
      answer:
        'Shkalla e papunësisë në BE ishte 6,2% në shtator 2026, e rregulluar sezonalisht. Në shtator 2025, ishte 6,0%.',
      highlight: '6,2%',
      seriesLabel: 'Shkalla e papunësisë në BE27, e rregulluar sezonalisht, %'
    }
  },
  ca: {
    name: 'Kanada',
    office: 'Zyra e Statistikave e Kanadasë',
    licence: 'Licenca e hapur',
    example: {
      question: 'Sa është shkalla e papunësisë në Kanada?',
      answer:
        'Shkalla e papunësisë në Kanada ishte 6,5% në shtator 2026, e rregulluar sezonalisht. Në shtator 2025, ishte 7,1%.',
      highlight: '6,5%',
      seriesLabel: 'Shkalla e papunësisë, e rregulluar sezonalisht, %'
    }
  },
  is: {
    name: 'Islanda',
    office: 'Zyra e Statistikave e Islandës',
    licence: 'CC BY 4.0',
    example: {
      question: 'Sa shpejt po rriten pagat në Islandë?',
      answer:
        'Në shtator 2026, pagat në Islandë ishin 5,6% më të larta se një vit më parë. Në shtator 2025, rritja vjetore ishte 7,8%.',
      highlight: '5,6%',
      seriesLabel: 'Indeksi i pagave, ndryshimi vjetor, %'
    }
  },
  hr: {
    name: 'Kroacia',
    office: 'Byroja Kroate e Statistikave',
    licence: 'Licenca e hapur (Kroacia)',
    example: {
      question: 'Sa mbërritje turistësh pati Kroacia në gusht?',
      answer:
        'Në gusht 2026, strukturat tregtare të akomodimit në Kroaci regjistruan 4 823 649 mbërritje turistësh. Në gusht 2025, ishin 4 714 658.',
      highlight: '4 823 649',
      seriesLabel: 'Mbërritje turistësh, persona'
    }
  },
  ie: {
    name: 'Irlanda',
    office: 'Zyra Qendrore e Statistikave e Irlandës',
    licence: 'CC BY 4.0',
    example: {
      question: 'Sa shpejt po rriten çmimet e pronave në Irlandë?',
      answer:
        'Çmimet e pronave rezidenciale në Irlandë u rritën me 5,1% në 12 muajt deri në gusht 2026. Në gusht 2025, rritja vjetore ishte 7,5%.',
      highlight: '5,1%',
      seriesLabel: 'Çmimet e pronave, ndryshimi 12-mujor, %'
    }
  },
  au: {
    name: 'Australia',
    office: 'Byroja Australiane e Statistikave',
    licence: 'CC BY 4.0',
    example: {
      question: 'Sa shpejt po rriten çmimet në Australi?',
      answer:
        'Çmimet e konsumit në Australi u rritën me 4,3% në 12 muajt deri në shtator 2026. Në shtator 2025, rritja vjetore ishte 3,6%.',
      highlight: '4,3%',
      seriesLabel: consumerPrices12
    }
  },
  ax: {
    name: 'Ishujt Åland',
    office: 'Zyra e Statistikave dhe Kërkimeve e Ålandit',
    licence: 'CC BY 4.0',
    example: {
      question: 'Cila është norma më e fundit e inflacionit në Ishujt Åland?',
      answer:
        'Çmimet e konsumit në Ishujt Åland u rritën me 2,5% në 12 muajt deri në tetor 2026. Në nëntor 2025, ishin 0,8% më të ulëta se një vit më parë.',
      highlight: '2,5%',
      seriesLabel: consumerPrices12
    }
  },
  mk: {
    name: 'Maqedonia e Veriut',
    office: 'Enti Shtetëror i Statistikës i Republikës së Maqedonisë së Veriut',
    licence: freeReuse,
    example: {
      question: 'Sa është norma e inflacionit në Maqedoninë e Veriut?',
      answer:
        'Çmimet e konsumit në Maqedoninë e Veriut u rritën me 3,3% në 12 muajt deri në tetor 2026. Në prill 2026, rritja vjetore ishte 5,7%.',
      highlight: '3,3%',
      seriesLabel: consumerPrices12
    }
  },
  xk: {
    name: 'Kosova',
    office: 'Agjencia e Statistikave të Kosovës',
    licence: freeReuse,
    example: {
      question: 'Sa është norma e inflacionit në Kosovë?',
      answer:
        'Çmimet e konsumit në Kosovë (IHÇK) u rritën me 6,7% në 12 muajt deri në mars 2026. Në prill 2025, rritja vjetore ishte 3,0%.',
      highlight: '6,7%',
      seriesLabel: 'Çmimet e konsumit (IHÇK), ndryshimi 12-mujor, %'
    }
  },
  md: {
    name: 'Moldavia',
    office: 'Byroja Kombëtare e Statistikave e Republikës së Moldavisë',
    licence: 'CC BY 4.0',
    example: {
      question: 'Sa shpejt u rritën çmimet në Moldavi vitin e kaluar?',
      answer:
        'Çmimet e konsumit në Moldavi u rritën me 7,8% në vitin 2025. Rritja më e madhe në 12 vitet e fundit ishte 28,7%, në vitin 2022.',
      highlight: '7,8%',
      seriesLabel: 'Çmimet e konsumit, ndryshimi vjetor, %'
    }
  },
  lu: {
    name: 'Luksemburgu',
    office:
      'Instituti Kombëtar i Statistikave dhe Studimeve Ekonomike i Luksemburgut',
    licence: 'CC0 1.0',
    example: {
      question: 'Sa është shkalla e papunësisë në Luksemburg?',
      answer:
        'Shkalla e papunësisë e rregulluar sezonalisht në Luksemburg ishte 6,4% në tetor 2026. Në nëntor 2025, ishte 6,2%.',
      highlight: '6,4%',
      seriesLabel: 'Shkalla e papunësisë, e rregulluar sezonalisht, %'
    }
  },
  es: {
    name: 'Spanja',
    office: 'Instituti Kombëtar i Statistikave i Spanjës',
    licence: 'CC BY 4.0',
    example: {
      question: 'Sa është shkalla e papunësisë në Spanjë?',
      answer:
        'Shkalla e papunësisë në Spanjë ishte 10,18% në tremujorin e tretë të vitit 2026. Në tremujorin e tretë të vitit 2025, ishte 10,45%.',
      highlight: '10,18%',
      seriesLabel: unemploymentRate
    }
  },
  pt: {
    name: 'Portugalia',
    office: 'Zyra e Statistikave e Portugalisë',
    licence: 'CC BY 4.0',
    example: {
      question: 'Sa është shkalla e papunësisë në Portugali?',
      answer:
        'Shkalla e papunësisë në Portugali ishte 5,7% në shtator 2026. Në tetor 2025, ishte 5,9%.',
      highlight: '5,7%',
      seriesLabel: unemploymentRate
    }
  },
  fr: {
    name: 'Franca',
    office: 'Instituti Kombëtar i Statistikave dhe Studimeve Ekonomike',
    licence: 'Licenca e hapur 2.0 (Etalab)',
    example: {
      question: 'Sa është norma e inflacionit në Francë?',
      answer:
        'Çmimet e konsumit në Francë u rritën me 3,0% në 12 muajt deri në shtator 2026. Në tetor 2025, rritja vjetore ishte 0,9%.',
      highlight: '3,0%',
      seriesLabel: consumerPrices12
    }
  },
  gb: {
    name: 'Britania e Madhe',
    office: 'Zyra Kombëtare e Statistikave e Britanisë së Madhe',
    licence: 'Open Government Licence v3.0',
    example: {
      question: 'Sa është norma e inflacionit në Britaninë e Madhe?',
      answer:
        'Çmimet e konsumit në Britaninë e Madhe u rritën me 3,6% në 12 muajt deri në tetor 2026. Në nëntor 2025, rritja vjetore ishte 3,2%.',
      highlight: '3,6%',
      seriesLabel: consumerPrices12
    }
  },
  be: {
    name: 'Belgjika',
    office: 'Statbel, zyra statistikore e Belgjikës',
    licence: 'CC BY 4.0',
    example: {
      question: 'Sa është norma e inflacionit në Belgjikë?',
      answer:
        'Çmimet e konsumit në Belgjikë (IHÇK) u rritën me 5,2% në 12 muajt deri në tetor 2026. Në nëntor 2025, rritja vjetore ishte 2,6%.',
      highlight: '5,2%',
      seriesLabel: 'Çmimet e konsumit (IHÇK), ndryshimi 12-mujor, %'
    }
  },
  cz: {
    name: 'Çekia',
    office: 'Zyra e Statistikave e Çekisë',
    licence: 'CC BY 4.0',
    example: {
      question: 'Sa është norma e inflacionit në Çeki?',
      answer:
        'Çmimet e konsumit në Çeki u rritën me 2,4% në 12 muajt deri në tetor 2026. Në nëntor 2025, rritja vjetore ishte 2,1%.',
      highlight: '2,4%',
      seriesLabel: consumerPrices12
    }
  },
  lt: {
    name: 'Lituania',
    office:
      'Agjencia Shtetërore e të Dhënave (Zyra e Statistikave e Lituanisë)',
    licence: 'Ripërdorim i lirë me përmendjen e burimit dhe datës së marrjes',
    example: {
      question: 'Sa është norma e inflacionit në Lituani?',
      answer:
        'Çmimet e konsumit në Lituani u rritën me 6,7% në 12 muajt deri në tetor 2026. Në nëntor 2025, rritja vjetore ishte 3,8%.',
      highlight: '6,7%',
      seriesLabel: consumerPrices12
    }
  },
  br: {
    name: 'Brazili',
    office: 'Instituti Brazilian i Gjeografisë dhe Statistikave',
    licence: 'Të dhëna të hapura, përdorim i lirë me përmendjen e burimit',
    example: {
      question: 'Sa është norma e inflacionit në Brazil?',
      answer:
        'Çmimet e konsumit në Brazil (IPCA) u rritën me 4,63% në 12 muajt deri në tetor 2026. Në nëntor 2025, rritja vjetore ishte 4,46%.',
      highlight: '4,63%',
      seriesLabel: 'Çmimet e konsumit (IPCA), ndryshimi 12-mujor, %'
    }
  },
  pl: {
    name: 'Polonia',
    office: 'Zyra e Statistikave e Polonisë',
    licence: 'CC BY 4.0',
    example: {
      question: 'Sa është shkalla e papunësisë në Poloni?',
      answer:
        'Shkalla e papunësisë së regjistruar në Poloni ishte 5,8% në tetor 2026. Në tetor 2025, ishte 5,6%.',
      highlight: '5,8%',
      seriesLabel: 'Shkalla e papunësisë së regjistruar, %'
    }
  },
  ch: {
    name: 'Zvicra',
    office: 'Zyra Federale e Statistikave e Zvicrës',
    licence: 'Përdorim i lirë, me përmendjen e burimit',
    example: {
      question: 'Sa njerëz jetojnë në Zvicër?',
      answer:
        'Në fund të vitit 2025, Zvicra kishte 9 127 125 banorë të përhershëm. Në fund të vitit 2024 kishte 9 051 029.',
      highlight: '9 127 125',
      seriesLabel: 'Popullsia e përhershme, persona'
    }
  }
};
