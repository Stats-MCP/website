import type { CountryText } from '@/data/country-text';

const inflation = 'Inflação anual, %';
const consumerPrices = 'Preços no consumidor, variação em 12 meses, %';
const seasonallyAdjustedUnemployment =
  'Taxa de desemprego, com ajustamento sazonal, %';
const freeReuse = 'Reutilização livre com indicação da fonte';

export const pt: CountryText = {
  si: {
    name: 'Eslovénia',
    office: 'Instituto de Estatística da República da Eslovénia',
    licence: freeReuse,
    example: {
      question: 'Qual é a taxa de inflação mais recente na Eslovénia?',
      answer:
        'Em outubro de 2026, os preços estavam 3,3% acima dos de outubro de 2025. A inflação atingiu o máximo de 3,6% em maio e junho.',
      highlight: '3,3%',
      seriesLabel: inflation
    }
  },
  no: {
    name: 'Noruega',
    office: 'Instituto de Estatística da Noruega',
    licence: 'CC BY 4.0',
    example: {
      question: 'Como evoluíram os preços da habitação na Noruega?',
      answer:
        'O índice de preços das habitações existentes na Noruega foi de 158,3 no 3.º trimestre de 2026 (2015 = 100). No 3.º trimestre de 2025, foi de 153,2.',
      highlight: '158,3',
      seriesLabel:
        'Índice de preços da habitação, habitações existentes (2015 = 100)'
    }
  },
  ee: {
    name: 'Estónia',
    office: 'Instituto de Estatística da Estónia',
    licence: 'CC BY-SA 4.0',
    example: {
      question: 'Qual é o salário médio mensal na Estónia?',
      answer:
        'O salário médio mensal bruto na Estónia foi de 2243 € no 2.º trimestre de 2026. No 2.º trimestre de 2025, foi de 2126 €.',
      highlight: '2243 €',
      seriesLabel: 'Salário médio mensal bruto, €'
    }
  },
  fo: {
    name: 'Ilhas Faroé',
    office: 'Instituto de Estatística das Ilhas Faroé',
    licence: 'CC BY 4.0',
    example: {
      question: 'Qual é a taxa de inflação mais recente nas Ilhas Faroé?',
      answer:
        'Em agosto de 2026, os preços estavam 2,5% acima dos de agosto de 2025. Em fevereiro de 2026, estavam 0,2% abaixo dos do ano anterior.',
      highlight: '2,5%',
      seriesLabel: inflation
    }
  },
  fi: {
    name: 'Finlândia',
    office: 'Instituto de Estatística da Finlândia',
    licence: 'CC BY 4.0',
    example: {
      question: 'Qual é o nível de desemprego na Finlândia?',
      answer:
        'A taxa de desemprego tendencial na Finlândia foi de 10,5% em setembro de 2026. Em setembro de 2025, foi de 10,0%.',
      highlight: '10,5%',
      seriesLabel: 'Taxa de desemprego, tendência, %'
    }
  },
  se: {
    name: 'Suécia',
    office: 'Instituto de Estatística da Suécia',
    licence: 'CC0',
    example: {
      question: 'Quantas pessoas vivem na Suécia?',
      answer:
        'A Suécia tinha 10 621 103 habitantes em agosto de 2026. Em agosto de 2025, tinha 10 605 098.',
      highlight: '10 621 103',
      seriesLabel: 'População, pessoas'
    }
  },
  dk: {
    name: 'Dinamarca',
    office: 'Instituto de Estatística da Dinamarca',
    licence: 'CC BY 4.0',
    example: {
      question: 'Quantas pessoas estão desempregadas na Dinamarca?',
      answer:
        'A Dinamarca tinha 83 055 desempregados líquidos em setembro de 2026, com ajustamento sazonal. Em setembro de 2025, o número era de 77 523.',
      highlight: '83 055',
      seriesLabel: 'Desempregados líquidos, com ajustamento sazonal, pessoas'
    }
  },
  nl: {
    name: 'Países Baixos',
    office: 'Instituto de Estatística dos Países Baixos',
    licence: 'CC BY 4.0',
    example: {
      question: 'Quantas pessoas vivem nos Países Baixos?',
      answer:
        'Os Países Baixos tinham 18 192 693 habitantes no final de setembro de 2026. Um ano antes, tinham 18 122 384.',
      highlight: '18 192 693',
      seriesLabel: 'População no final do mês, pessoas'
    }
  },
  eu: {
    name: 'UE e EFTA',
    office: 'Eurostat, o serviço de estatística da União Europeia',
    licence: freeReuse,
    example: {
      question: 'Qual é a taxa de desemprego na UE?',
      answer:
        'A taxa de desemprego da UE foi de 6,2% em setembro de 2026, com ajustamento sazonal. Em setembro de 2025, foi de 6,0%.',
      highlight: '6,2%',
      seriesLabel: 'Taxa de desemprego da UE27, com ajustamento sazonal, %'
    }
  },
  ca: {
    name: 'Canadá',
    office: 'Statistics Canada',
    licence: 'Licença Aberta',
    example: {
      question: 'Qual é a taxa de desemprego no Canadá?',
      answer:
        'A taxa de desemprego no Canadá foi de 6,5% em setembro de 2026, com ajustamento sazonal. Em setembro de 2025, foi de 7,1%.',
      highlight: '6,5%',
      seriesLabel: seasonallyAdjustedUnemployment
    }
  },
  is: {
    name: 'Islândia',
    office: 'Instituto de Estatística da Islândia',
    licence: 'CC BY 4.0',
    example: {
      question: 'A que ritmo estão a subir os salários na Islândia?',
      answer:
        'Em setembro de 2026, os salários na Islândia estavam 5,6% acima dos do ano anterior. Em setembro de 2025, a subida anual foi de 7,8%.',
      highlight: '5,6%',
      seriesLabel: 'Índice de salários, variação anual, %'
    }
  },
  hr: {
    name: 'Croácia',
    office: 'Instituto Croata de Estatística',
    licence: 'Licença Aberta (Croácia)',
    example: {
      question: 'Quantas chegadas de turistas teve a Croácia em agosto?',
      answer:
        'Em agosto de 2026, registaram-se 4 823 649 chegadas de turistas a alojamentos comerciais na Croácia. Em agosto de 2025, registaram-se 4 714 658.',
      highlight: '4 823 649',
      seriesLabel: 'Chegadas de turistas, pessoas'
    }
  },
  ie: {
    name: 'Irlanda',
    office: 'Instituto Central de Estatística da Irlanda',
    licence: 'CC BY 4.0',
    example: {
      question: 'A que ritmo estão a subir os preços da habitação na Irlanda?',
      answer:
        'Os preços dos imóveis residenciais na Irlanda subiram 5,1% nos 12 meses até agosto de 2026. Em agosto de 2025, a subida anual foi de 7,5%.',
      highlight: '5,1%',
      seriesLabel: 'Preços dos imóveis, variação em 12 meses, %'
    }
  },
  au: {
    name: 'Austrália',
    office: 'Instituto Australiano de Estatística',
    licence: 'CC BY 4.0',
    example: {
      question: 'A que ritmo estão a subir os preços na Austrália?',
      answer:
        'Os preços no consumidor na Austrália subiram 4,3% nos 12 meses até setembro de 2026. Em setembro de 2025, a subida anual foi de 3,6%.',
      highlight: '4,3%',
      seriesLabel: consumerPrices
    }
  },
  ax: {
    name: 'Ilhas Åland',
    office: 'Instituto de Estatística e Investigação das Ilhas Åland',
    licence: 'CC BY 4.0',
    example: {
      question: 'Qual é a taxa de inflação mais recente nas Ilhas Åland?',
      answer:
        'Os preços no consumidor nas Ilhas Åland subiram 2,5% nos 12 meses até outubro de 2026. Em novembro de 2025, estavam 0,8% abaixo dos do ano anterior.',
      highlight: '2,5%',
      seriesLabel: consumerPrices
    }
  },
  mk: {
    name: 'Macedónia do Norte',
    office:
      'Instituto Estatal de Estatística da República da Macedónia do Norte',
    licence: freeReuse,
    example: {
      question: 'Qual é a taxa de inflação na Macedónia do Norte?',
      answer:
        'Os preços no consumidor na Macedónia do Norte subiram 3,3% nos 12 meses até outubro de 2026. Em abril de 2026, a subida anual foi de 5,7%.',
      highlight: '3,3%',
      seriesLabel: consumerPrices
    }
  },
  xk: {
    name: 'Kosovo',
    office: 'Agência de Estatística do Kosovo',
    licence: freeReuse,
    example: {
      question: 'Qual é a taxa de inflação no Kosovo?',
      answer:
        'Os preços no consumidor no Kosovo (IHPC) subiram 6,7% nos 12 meses até março de 2026. Em abril de 2025, a subida anual foi de 3,0%.',
      highlight: '6,7%',
      seriesLabel: 'Preços no consumidor (IHPC), variação em 12 meses, %'
    }
  },
  md: {
    name: 'Moldávia',
    office: 'Instituto Nacional de Estatística da República da Moldávia',
    licence: 'CC BY 4.0',
    example: {
      question: 'Quanto subiram os preços na Moldávia no ano passado?',
      answer:
        'Os preços no consumidor na Moldávia subiram 7,8% em 2025. A maior subida dos últimos 12 anos foi de 28,7%, em 2022.',
      highlight: '7,8%',
      seriesLabel: 'Preços no consumidor, variação anual, %'
    }
  },
  lu: {
    name: 'Luxemburgo',
    office:
      'Instituto Nacional de Estatística e de Estudos Económicos do Luxemburgo',
    licence: 'CC0 1.0',
    example: {
      question: 'Qual é a taxa de desemprego no Luxemburgo?',
      answer:
        'A taxa de desemprego com ajustamento sazonal no Luxemburgo foi de 6,4% em outubro de 2026. Em novembro de 2025, foi de 6,2%.',
      highlight: '6,4%',
      seriesLabel: seasonallyAdjustedUnemployment
    }
  },
  es: {
    name: 'Espanha',
    office: 'Instituto Nacional de Estatística de Espanha',
    licence: 'CC BY 4.0',
    example: {
      question: 'Qual é a taxa de desemprego em Espanha?',
      answer:
        'A taxa de desemprego em Espanha foi de 10,18% no terceiro trimestre de 2026. No terceiro trimestre de 2025, foi de 10,45%.',
      highlight: '10,18%',
      seriesLabel: 'Taxa de desemprego, %'
    }
  },
  pt: {
    name: 'Portugal',
    office: 'Instituto Nacional de Estatística',
    licence: 'CC BY 4.0',
    example: {
      question: 'Qual é a taxa de desemprego em Portugal?',
      answer:
        'A taxa de desemprego em Portugal foi de 5,7% em setembro de 2026. Em outubro de 2025, foi de 5,9%.',
      highlight: '5,7%',
      seriesLabel: 'Taxa de desemprego, %'
    }
  },
  fr: {
    name: 'França',
    office: 'Instituto Nacional de Estatística e de Estudos Económicos',
    licence: 'Licença Aberta 2.0 (Etalab)',
    example: {
      question: 'Qual é a taxa de inflação em França?',
      answer:
        'Os preços no consumidor em França subiram 3,0% nos 12 meses até setembro de 2026. Em outubro de 2025, a subida anual foi de 0,9%.',
      highlight: '3,0%',
      seriesLabel: consumerPrices
    }
  },
  gb: {
    name: 'Reino Unido',
    office: 'Gabinete de Estatísticas Nacionais',
    licence: 'Open Government Licence v3.0',
    example: {
      question: 'Qual é a taxa de inflação no Reino Unido?',
      answer:
        'Os preços no consumidor no Reino Unido subiram 3,6% nos 12 meses até outubro de 2026. Em novembro de 2025, a subida anual foi de 3,2%.',
      highlight: '3,6%',
      seriesLabel: consumerPrices
    }
  },
  be: {
    name: 'Bélgica',
    office: 'Statbel, o instituto belga de estatística',
    licence: 'CC BY 4.0',
    example: {
      question: 'Qual é a taxa de inflação na Bélgica?',
      answer:
        'Os preços no consumidor na Bélgica (IHPC) subiram 5,2% nos 12 meses até outubro de 2026. Em novembro de 2025, a subida anual foi de 2,6%.',
      highlight: '5,2%',
      seriesLabel: 'Preços no consumidor (IHPC), variação em 12 meses, %'
    }
  },
  cz: {
    name: 'Chéquia',
    office: 'Instituto Checo de Estatística',
    licence: 'CC BY 4.0',
    example: {
      question: 'Qual é a taxa de inflação na Chéquia?',
      answer:
        'Os preços no consumidor na Chéquia subiram 2,4% nos 12 meses até outubro de 2026. Em novembro de 2025, a subida anual foi de 2,1%.',
      highlight: '2,4%',
      seriesLabel: consumerPrices
    }
  },
  lt: {
    name: 'Lituânia',
    office: 'Agência Estatal de Dados (Estatísticas da Lituânia)',
    licence: 'Reutilização livre com indicação da fonte e da data de consulta',
    example: {
      question: 'Qual é a taxa de inflação na Lituânia?',
      answer:
        'Os preços no consumidor na Lituânia subiram 6,7% nos 12 meses até outubro de 2026. Em novembro de 2025, a subida anual foi de 3,8%.',
      highlight: '6,7%',
      seriesLabel: consumerPrices
    }
  },
  br: {
    name: 'Brasil',
    office: 'Instituto Brasileiro de Geografia e Estatística',
    licence: 'Dados abertos, utilização livre com indicação da fonte',
    example: {
      question: 'Qual é a taxa de inflação no Brasil?',
      answer:
        'Os preços no consumidor no Brasil (IPCA) subiram 4,63% nos 12 meses até outubro de 2026. Em novembro de 2025, a subida anual foi de 4,46%.',
      highlight: '4,63%',
      seriesLabel: 'Preços no consumidor (IPCA), variação em 12 meses, %'
    }
  },
  pl: {
    name: 'Polónia',
    office: 'Instituto Central de Estatística da Polónia',
    licence: 'CC BY 4.0',
    example: {
      question: 'Qual é a taxa de desemprego na Polónia?',
      answer:
        'A taxa de desemprego registado na Polónia foi de 5,8% em outubro de 2026. Em outubro de 2025, foi de 5,6%.',
      highlight: '5,8%',
      seriesLabel: 'Taxa de desemprego registado, %'
    }
  },
  ch: {
    name: 'Suíça',
    office: 'Instituto Federal de Estatística da Suíça',
    licence: 'Uso livre, com indicação da fonte',
    example: {
      question: 'Quantas pessoas vivem na Suíça?',
      answer:
        'A Suíça tinha 9 127 125 residentes permanentes no final de 2025. No final de 2024, tinha 9 051 029.',
      highlight: '9 127 125',
      seriesLabel: 'População residente permanente, pessoas'
    }
  }
};
