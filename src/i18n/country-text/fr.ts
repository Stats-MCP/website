import type { CountryText } from '@/data/country-text';

const inflation = 'Inflation annuelle, %';

export const fr: CountryText = {
  si: {
    name: 'Slovénie',
    office: 'Office statistique de la République de Slovénie',
    licence: 'Réutilisation libre avec mention de la source',
    example: {
      question: 'Quel est le dernier taux d’inflation en Slovénie ?',
      answer:
        'En octobre 2026, les prix étaient supérieurs de 3,3 % à ceux d’octobre 2025. L’inflation a atteint son maximum en mai et en juin (3,6 %).',
      highlight: '3,3 %',
      seriesLabel: inflation
    }
  },
  no: {
    name: 'Norvège',
    office: 'Office statistique de la Norvège',
    licence: 'CC BY 4.0',
    example: {
      question: 'Comment les prix des logements ont-ils évolué en Norvège ?',
      answer:
        'L’indice des prix des logements anciens en Norvège était de 158,3 au 3e trimestre 2026 (2015 = 100). Au 3e trimestre 2025, il était de 153,2.',
      highlight: '158,3',
      seriesLabel: 'Indice des prix des logements anciens (2015 = 100)'
    }
  },
  ee: {
    name: 'Estonie',
    office: 'Office statistique de l’Estonie',
    licence: 'CC BY-SA 4.0',
    example: {
      question: 'Quel est le salaire mensuel moyen en Estonie ?',
      answer:
        'Le salaire mensuel brut moyen en Estonie était de 2 243 € au 2e trimestre 2026. Au 2e trimestre 2025, il était de 2 126 €.',
      highlight: '2 243 €',
      seriesLabel: 'Salaire mensuel brut moyen, €'
    }
  },
  fo: {
    name: 'Îles Féroé',
    office: 'Office statistique des îles Féroé',
    licence: 'CC BY 4.0',
    example: {
      question: 'Quel est le dernier taux d’inflation aux îles Féroé ?',
      answer:
        'En août 2026, les prix étaient supérieurs de 2,5 % à ceux d’août 2025. En février 2026, ils étaient inférieurs de 0,2 % à ceux de l’année précédente.',
      highlight: '2,5 %',
      seriesLabel: inflation
    }
  },
  fi: {
    name: 'Finlande',
    office: 'Office statistique de la Finlande',
    licence: 'CC BY 4.0',
    example: {
      question: 'Quel est le niveau du chômage en Finlande ?',
      answer:
        'Le taux de chômage tendanciel en Finlande était de 10,5 % en septembre 2026. En septembre 2025, il était de 10,0 %.',
      highlight: '10,5 %',
      seriesLabel: 'Taux de chômage, tendance, %'
    }
  },
  se: {
    name: 'Suède',
    office: 'Office statistique de la Suède',
    licence: 'CC0',
    example: {
      question: 'Combien de personnes vivent en Suède ?',
      answer:
        'La Suède comptait 10 621 103 habitants en août 2026. En août 2025, elle en comptait 10 605 098.',
      highlight: '10 621 103',
      seriesLabel: 'Population, personnes'
    }
  },
  dk: {
    name: 'Danemark',
    office: 'Office statistique du Danemark',
    licence: 'CC BY 4.0',
    example: {
      question: 'Combien de personnes sont au chômage au Danemark ?',
      answer:
        'En septembre 2026, le Danemark comptait 83 055 chômeurs nets, en données corrigées des variations saisonnières. En septembre 2025, ils étaient 77 523.',
      highlight: '83 055',
      seriesLabel: 'Chômeurs nets, CVS, personnes'
    }
  },
  nl: {
    name: 'Pays-Bas',
    office: 'Bureau central de la statistique des Pays-Bas',
    licence: 'CC BY 4.0',
    example: {
      question: 'Combien de personnes vivent aux Pays-Bas ?',
      answer:
        'Fin septembre 2026, les Pays-Bas comptaient 18 192 693 habitants. Un an plus tôt, ils en comptaient 18 122 384.',
      highlight: '18 192 693',
      seriesLabel: 'Population en fin de mois, personnes'
    }
  },
  eu: {
    name: 'UE et AELE',
    office: 'Eurostat, l’office statistique de l’Union européenne',
    licence: 'Réutilisation libre avec mention de la source',
    example: {
      question: 'Quel est le taux de chômage dans l’UE ?',
      answer:
        'Le taux de chômage de l’UE était de 6,2 % en septembre 2026, en données corrigées des variations saisonnières. En septembre 2025, il était de 6,0 %.',
      highlight: '6,2 %',
      seriesLabel: 'Taux de chômage UE27, CVS, %'
    }
  },
  ca: {
    name: 'Canada',
    office: 'Statistique Canada',
    licence: 'Licence ouverte de Statistique Canada',
    example: {
      question: 'Quel est le taux de chômage au Canada ?',
      answer:
        'Le taux de chômage au Canada était de 6,5 % en septembre 2026, en données désaisonnalisées. En septembre 2025, il était de 7,1 %.',
      highlight: '6,5 %',
      seriesLabel: 'Taux de chômage, désaisonnalisé, %'
    }
  },
  is: {
    name: 'Islande',
    office: 'Office statistique de l’Islande',
    licence: 'CC BY 4.0',
    example: {
      question: 'À quel rythme les salaires augmentent-ils en Islande ?',
      answer:
        'En septembre 2026, les salaires en Islande étaient supérieurs de 5,6 % à ceux de l’année précédente. En septembre 2025, la hausse annuelle était de 7,8 %.',
      highlight: '5,6 %',
      seriesLabel: 'Indice des salaires, variation annuelle, %'
    }
  },
  hr: {
    name: 'Croatie',
    office: 'Bureau croate de statistique',
    licence: 'Licence ouverte (Croatie)',
    example: {
      question:
        'Combien d’arrivées de touristes la Croatie a-t-elle enregistrées en août ?',
      answer:
        'En août 2026, la Croatie a enregistré 4 823 649 arrivées de touristes dans des hébergements marchands. En août 2025, elle en avait enregistré 4 714 658.',
      highlight: '4 823 649',
      seriesLabel: 'Arrivées de touristes, personnes'
    }
  },
  ie: {
    name: 'Irlande',
    office: 'Office central de la statistique d’Irlande',
    licence: 'CC BY 4.0',
    example: {
      question:
        'À quel rythme les prix de l’immobilier augmentent-ils en Irlande ?',
      answer:
        'Les prix des logements en Irlande ont augmenté de 5,1 % sur les 12 mois jusqu’en août 2026. En août 2025, la hausse annuelle était de 7,5 %.',
      highlight: '5,1 %',
      seriesLabel: 'Prix des logements, variation sur 12 mois, %'
    }
  },
  au: {
    name: 'Australie',
    office: 'Bureau australien de statistique',
    licence: 'CC BY 4.0',
    example: {
      question: 'À quel rythme les prix augmentent-ils en Australie ?',
      answer:
        'Les prix à la consommation en Australie ont augmenté de 4,3 % sur les 12 mois jusqu’en septembre 2026. En septembre 2025, la hausse annuelle était de 3,6 %.',
      highlight: '4,3 %',
      seriesLabel: 'Prix à la consommation, variation sur 12 mois, %'
    }
  },
  ax: {
    name: 'Îles Åland',
    office: 'Bureau de statistique et d’études d’Åland',
    licence: 'CC BY 4.0',
    example: {
      question: 'Quel est le dernier taux d’inflation aux îles Åland ?',
      answer:
        'Les prix à la consommation aux îles Åland ont augmenté de 2,5 % sur les 12 mois jusqu’en octobre 2026. En novembre 2025, ils étaient inférieurs de 0,8 % à ceux de l’année précédente.',
      highlight: '2,5 %',
      seriesLabel: 'Prix à la consommation, variation sur 12 mois, %'
    }
  },
  mk: {
    name: 'Macédoine du Nord',
    office:
      'Office d’État de la statistique de la République de Macédoine du Nord',
    licence: 'Réutilisation libre avec mention de la source',
    example: {
      question: 'Quel est le taux d’inflation en Macédoine du Nord ?',
      answer:
        'Les prix à la consommation en Macédoine du Nord ont augmenté de 3,3 % sur les 12 mois jusqu’en octobre 2026. En avril 2026, la hausse annuelle était de 5,7 %.',
      highlight: '3,3 %',
      seriesLabel: 'Prix à la consommation, variation sur 12 mois, %'
    }
  },
  xk: {
    name: 'Kosovo',
    office: 'Agence de statistique du Kosovo',
    licence: 'Réutilisation libre avec mention de la source',
    example: {
      question: 'Quel est le taux d’inflation au Kosovo ?',
      answer:
        'Les prix à la consommation au Kosovo (IPCH) ont augmenté de 6,7 % sur les 12 mois jusqu’en mars 2026. En avril 2025, la hausse annuelle était de 3,0 %.',
      highlight: '6,7 %',
      seriesLabel: 'Prix à la consommation (IPCH), variation sur 12 mois, %'
    }
  },
  md: {
    name: 'Moldavie',
    office: 'Bureau national de la statistique de la République de Moldavie',
    licence: 'CC BY 4.0',
    example: {
      question:
        'À quel rythme les prix ont-ils augmenté en Moldavie l’an dernier ?',
      answer:
        'Les prix à la consommation en Moldavie ont augmenté de 7,8 % en 2025. La plus forte hausse des 12 dernières années a été de 28,7 %, en 2022.',
      highlight: '7,8 %',
      seriesLabel: 'Prix à la consommation, variation annuelle, %'
    }
  },
  lu: {
    name: 'Luxembourg',
    office:
      'Institut national de la statistique et des études économiques du Grand-Duché de Luxembourg',
    licence: 'CC0 1.0',
    example: {
      question: 'Quel est le taux de chômage au Luxembourg ?',
      answer:
        'Le taux de chômage au Luxembourg était de 6,4 % en octobre 2026, en données corrigées des variations saisonnières. En novembre 2025, il était de 6,2 %.',
      highlight: '6,4 %',
      seriesLabel: 'Taux de chômage, CVS, %'
    }
  },
  es: {
    name: 'Espagne',
    office: 'Institut national de la statistique d’Espagne',
    licence: 'CC BY 4.0',
    example: {
      question: 'Quel est le taux de chômage en Espagne ?',
      answer:
        'Le taux de chômage en Espagne était de 10,18 % au 3e trimestre 2026. Au 3e trimestre 2025, il était de 10,45 %.',
      highlight: '10,18 %',
      seriesLabel: 'Taux de chômage, %'
    }
  },
  pt: {
    name: 'Portugal',
    office: 'Office statistique du Portugal',
    licence: 'CC BY 4.0',
    example: {
      question: 'Quel est le taux de chômage au Portugal ?',
      answer:
        'Le taux de chômage au Portugal était de 5,7 % en septembre 2026. En octobre 2025, il était de 5,9 %.',
      highlight: '5,7 %',
      seriesLabel: 'Taux de chômage, %'
    }
  },
  fr: {
    name: 'France',
    office: 'Institut national de la statistique et des études économiques',
    licence: 'Licence Ouverte 2.0 (Etalab)',
    example: {
      question: 'Quel est le taux d’inflation en France ?',
      answer:
        'Les prix à la consommation en France ont augmenté de 3,0 % sur les 12 mois jusqu’en septembre 2026. En octobre 2025, la hausse annuelle était de 0,9 %.',
      highlight: '3,0 %',
      seriesLabel: 'Prix à la consommation, variation sur 12 mois, %'
    }
  },
  gb: {
    name: 'Royaume-Uni',
    office: 'Office des statistiques nationales',
    licence: 'Open Government Licence v3.0',
    example: {
      question: 'Quel est le taux d’inflation au Royaume-Uni ?',
      answer:
        'Les prix à la consommation au Royaume-Uni ont augmenté de 3,6 % sur les 12 mois jusqu’en octobre 2026. En novembre 2025, la hausse annuelle était de 3,2 %.',
      highlight: '3,6 %',
      seriesLabel: 'Prix à la consommation, variation sur 12 mois, %'
    }
  },
  be: {
    name: 'Belgique',
    office: 'Statbel, l’office belge de statistique',
    licence: 'CC BY 4.0',
    example: {
      question: 'Quel est le taux d’inflation en Belgique ?',
      answer:
        'Les prix à la consommation en Belgique (IPCH) ont augmenté de 5,2 % sur les 12 mois jusqu’en octobre 2026. En novembre 2025, la hausse annuelle était de 2,6 %.',
      highlight: '5,2 %',
      seriesLabel: 'Prix à la consommation (IPCH), variation sur 12 mois, %'
    }
  },
  cz: {
    name: 'Tchéquie',
    office: 'Office tchèque de statistique',
    licence: 'CC BY 4.0',
    example: {
      question: 'Quel est le taux d’inflation en Tchéquie ?',
      answer:
        'Les prix à la consommation en Tchéquie ont augmenté de 2,4 % sur les 12 mois jusqu’en octobre 2026. En novembre 2025, la hausse annuelle était de 2,1 %.',
      highlight: '2,4 %',
      seriesLabel: 'Prix à la consommation, variation sur 12 mois, %'
    }
  },
  lt: {
    name: 'Lituanie',
    office: 'Agence nationale des données (Statistique Lituanie)',
    licence:
      'Réutilisation libre avec mention de la source et de la date de consultation',
    example: {
      question: 'Quel est le taux d’inflation en Lituanie ?',
      answer:
        'Les prix à la consommation en Lituanie ont augmenté de 6,7 % sur les 12 mois jusqu’en octobre 2026. En novembre 2025, la hausse annuelle était de 3,8 %.',
      highlight: '6,7 %',
      seriesLabel: 'Prix à la consommation, variation sur 12 mois, %'
    }
  },
  br: {
    name: 'Brésil',
    office: 'Institut brésilien de géographie et de statistique',
    licence: 'Données ouvertes, utilisation libre avec mention de la source',
    example: {
      question: 'Quel est le taux d’inflation au Brésil ?',
      answer:
        'Les prix à la consommation au Brésil (IPCA) ont augmenté de 4,63 % sur les 12 mois jusqu’en octobre 2026. En novembre 2025, la hausse annuelle était de 4,46 %.',
      highlight: '4,63 %',
      seriesLabel: 'Prix à la consommation (IPCA), variation sur 12 mois, %'
    }
  },
  pl: {
    name: 'Pologne',
    office: 'Office central de statistique de Pologne',
    licence: 'CC BY 4.0',
    example: {
      question: 'Quel est le taux de chômage en Pologne ?',
      answer:
        'Le taux de chômage enregistré en Pologne était de 5,8 % en octobre 2026. En octobre 2025, il était de 5,6 %.',
      highlight: '5,8 %',
      seriesLabel: 'Taux de chômage enregistré, %'
    }
  },
  ch: {
    name: 'Suisse',
    office: 'Office fédéral de la statistique',
    licence: 'Utilisation libre, source obligatoire',
    example: {
      question: 'Combien de personnes vivent en Suisse ?',
      answer:
        'La Suisse comptait 9 127 125 résidents permanents à la fin de 2025. À la fin de 2024, elle en comptait 9 051 029.',
      highlight: '9 127 125',
      seriesLabel: 'Population résidante permanente, personnes'
    }
  }
};
