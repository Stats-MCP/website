import type { CountryText } from '@/data/country-text';

const inflation = 'Inflación anual, %';
const consumerPrices = 'Precios de consumo, variación en 12 meses, %';
const unemploymentAdjusted = 'Tasa de paro, desestacionalizada, %';
const freeReuse = 'Reutilización libre con atribución';

export const es: CountryText = {
  si: {
    name: 'Eslovenia',
    office: 'Oficina de Estadística de la República de Eslovenia',
    licence: freeReuse,
    example: {
      question: '¿Cuál es la última tasa de inflación en Eslovenia?',
      answer:
        'En octubre de 2026, los precios eran un 3,3 % más altos que en octubre de 2025. La inflación alcanzó su máximo en mayo y junio, con un 3,6 %.',
      highlight: '3,3 %',
      seriesLabel: inflation
    }
  },
  no: {
    name: 'Noruega',
    office: 'Oficina de Estadística de Noruega',
    licence: 'CC BY 4.0',
    example: {
      question: '¿Cómo han cambiado los precios de la vivienda en Noruega?',
      answer:
        'El índice de precios de la vivienda de segunda mano en Noruega fue de 158,3 en el tercer trimestre de 2026 (2015 = 100). En el tercer trimestre de 2025, fue de 153,2.',
      highlight: '158,3',
      seriesLabel:
        'Índice de precios de la vivienda de segunda mano (2015 = 100)'
    }
  },
  ee: {
    name: 'Estonia',
    office: 'Oficina de Estadística de Estonia',
    licence: 'CC BY-SA 4.0',
    example: {
      question: '¿Cuál es el salario mensual medio en Estonia?',
      answer:
        'El salario bruto mensual medio en Estonia fue de 2243 € en el segundo trimestre de 2026. En el segundo trimestre de 2025, fue de 2126 €.',
      highlight: '2243 €',
      seriesLabel: 'Salario bruto mensual medio, €'
    }
  },
  fo: {
    name: 'Islas Feroe',
    office: 'Oficina de Estadística de las Islas Feroe',
    licence: 'CC BY 4.0',
    example: {
      question: '¿Cuál es la última tasa de inflación en las Islas Feroe?',
      answer:
        'En agosto de 2026, los precios eran un 2,5 % más altos que en agosto de 2025. En febrero de 2026, eran un 0,2 % más bajos que un año antes.',
      highlight: '2,5 %',
      seriesLabel: inflation
    }
  },
  fi: {
    name: 'Finlandia',
    office: 'Oficina de Estadística de Finlandia',
    licence: 'CC BY 4.0',
    example: {
      question: '¿Qué nivel de paro tiene Finlandia?',
      answer:
        'La tasa de paro tendencial en Finlandia fue del 10,5 % en septiembre de 2026. En septiembre de 2025, fue del 10,0 %.',
      highlight: '10,5 %',
      seriesLabel: 'Tasa de paro, tendencia, %'
    }
  },
  se: {
    name: 'Suecia',
    office: 'Oficina de Estadística de Suecia',
    licence: 'CC0',
    example: {
      question: '¿Cuántas personas viven en Suecia?',
      answer:
        'Suecia tenía 10.621.103 habitantes en agosto de 2026. En agosto de 2025, tenía 10.605.098.',
      highlight: '10.621.103',
      seriesLabel: 'Población, personas'
    }
  },
  dk: {
    name: 'Dinamarca',
    office: 'Oficina de Estadística de Dinamarca',
    licence: 'CC BY 4.0',
    example: {
      question: '¿Cuántas personas están en paro en Dinamarca?',
      answer:
        'Dinamarca tenía 83.055 parados netos en septiembre de 2026, en datos desestacionalizados. En septiembre de 2025, la cifra era de 77.523.',
      highlight: '83.055',
      seriesLabel: 'Parados netos, desestacionalizados, personas'
    }
  },
  nl: {
    name: 'Países Bajos',
    office: 'Oficina Central de Estadística de los Países Bajos',
    licence: 'CC BY 4.0',
    example: {
      question: '¿Cuántas personas viven en los Países Bajos?',
      answer:
        'Los Países Bajos tenían 18.192.693 habitantes a finales de septiembre de 2026. Un año antes, tenían 18.122.384.',
      highlight: '18.192.693',
      seriesLabel: 'Población a final de mes, personas'
    }
  },
  eu: {
    name: 'UE y AELC',
    office: 'Eurostat, la oficina estadística de la Unión Europea',
    licence: freeReuse,
    example: {
      question: '¿Cuál es la tasa de paro en la UE?',
      answer:
        'La tasa de paro de la UE fue del 6,2 % en septiembre de 2026, en datos desestacionalizados. En septiembre de 2025, fue del 6,0 %.',
      highlight: '6,2 %',
      seriesLabel: 'Tasa de paro UE-27, desestacionalizada, %'
    }
  },
  ca: {
    name: 'Canadá',
    office: 'Statistics Canada',
    licence: 'Licencia abierta',
    example: {
      question: '¿Cuál es la tasa de paro en Canadá?',
      answer:
        'La tasa de paro en Canadá fue del 6,5 % en septiembre de 2026, en datos desestacionalizados. En septiembre de 2025, fue del 7,1 %.',
      highlight: '6,5 %',
      seriesLabel: unemploymentAdjusted
    }
  },
  is: {
    name: 'Islandia',
    office: 'Oficina de Estadística de Islandia',
    licence: 'CC BY 4.0',
    example: {
      question: '¿A qué ritmo suben los salarios en Islandia?',
      answer:
        'En septiembre de 2026, los salarios en Islandia eran un 5,6 % más altos que un año antes. En septiembre de 2025, la subida anual fue del 7,8 %.',
      highlight: '5,6 %',
      seriesLabel: 'Índice de salarios, variación anual, %'
    }
  },
  hr: {
    name: 'Croacia',
    office: 'Oficina Croata de Estadística',
    licence: 'Licencia abierta (Croacia)',
    example: {
      question: '¿Cuántas llegadas de turistas registró Croacia en agosto?',
      answer:
        'En agosto de 2026, Croacia registró 4.823.649 llegadas de turistas a alojamientos comerciales. En agosto de 2025, registró 4.714.658.',
      highlight: '4.823.649',
      seriesLabel: 'Llegadas de turistas, personas'
    }
  },
  ie: {
    name: 'Irlanda',
    office: 'Oficina Central de Estadística de Irlanda',
    licence: 'CC BY 4.0',
    example: {
      question: '¿A qué ritmo suben los precios de la vivienda en Irlanda?',
      answer:
        'Los precios de la vivienda en Irlanda subieron un 5,1 % en los 12 meses hasta agosto de 2026. En agosto de 2025, la subida anual fue del 7,5 %.',
      highlight: '5,1 %',
      seriesLabel: 'Precios de la vivienda, variación en 12 meses, %'
    }
  },
  au: {
    name: 'Australia',
    office: 'Oficina Australiana de Estadística',
    licence: 'CC BY 4.0',
    example: {
      question: '¿A qué ritmo suben los precios en Australia?',
      answer:
        'Los precios de consumo en Australia subieron un 4,3 % en los 12 meses hasta septiembre de 2026. En septiembre de 2025, la subida anual fue del 3,6 %.',
      highlight: '4,3 %',
      seriesLabel: consumerPrices
    }
  },
  ax: {
    name: 'Islas Åland',
    office: 'Oficina de Estadística e Investigación de Åland',
    licence: 'CC BY 4.0',
    example: {
      question: '¿Cuál es la última tasa de inflación en las Islas Åland?',
      answer:
        'Los precios de consumo en las Islas Åland subieron un 2,5 % en los 12 meses hasta octubre de 2026. En noviembre de 2025, eran un 0,8 % más bajos que un año antes.',
      highlight: '2,5 %',
      seriesLabel: consumerPrices
    }
  },
  mk: {
    name: 'Macedonia del Norte',
    office:
      'Oficina Estatal de Estadística de la República de Macedonia del Norte',
    licence: freeReuse,
    example: {
      question: '¿Cuál es la tasa de inflación en Macedonia del Norte?',
      answer:
        'Los precios de consumo en Macedonia del Norte subieron un 3,3 % en los 12 meses hasta octubre de 2026. En abril de 2026, la subida anual fue del 5,7 %.',
      highlight: '3,3 %',
      seriesLabel: consumerPrices
    }
  },
  xk: {
    name: 'Kosovo',
    office: 'Agencia de Estadística de Kosovo',
    licence: freeReuse,
    example: {
      question: '¿Cuál es la tasa de inflación en Kosovo?',
      answer:
        'Los precios de consumo en Kosovo (IPCA) subieron un 6,7 % en los 12 meses hasta marzo de 2026. En abril de 2025, la subida anual fue del 3,0 %.',
      highlight: '6,7 %',
      seriesLabel: 'Precios de consumo (IPCA), variación en 12 meses, %'
    }
  },
  md: {
    name: 'Moldavia',
    office: 'Oficina Nacional de Estadística de la República de Moldavia',
    licence: 'CC BY 4.0',
    example: {
      question: '¿Cuánto subieron los precios en Moldavia el año pasado?',
      answer:
        'Los precios de consumo en Moldavia subieron un 7,8 % en 2025. La mayor subida de los últimos 12 años fue del 28,7 %, en 2022.',
      highlight: '7,8 %',
      seriesLabel: 'Precios de consumo, variación anual, %'
    }
  },
  lu: {
    name: 'Luxemburgo',
    office:
      'Instituto Nacional de Estadística y Estudios Económicos de Luxemburgo',
    licence: 'CC0 1.0',
    example: {
      question: '¿Cuál es la tasa de paro en Luxemburgo?',
      answer:
        'La tasa de paro desestacionalizada en Luxemburgo fue del 6,4 % en octubre de 2026. En noviembre de 2025, fue del 6,2 %.',
      highlight: '6,4 %',
      seriesLabel: unemploymentAdjusted
    }
  },
  es: {
    name: 'España',
    office: 'Instituto Nacional de Estadística',
    licence: 'CC BY 4.0',
    example: {
      question: '¿Cuál es la tasa de paro en España?',
      answer:
        'La tasa de paro en España fue del 10,18 % en el tercer trimestre de 2026. En el tercer trimestre de 2025, fue del 10,45 %.',
      highlight: '10,18 %',
      seriesLabel: 'Tasa de paro, %'
    }
  },
  pt: {
    name: 'Portugal',
    office: 'Instituto Nacional de Estadística de Portugal',
    licence: 'CC BY 4.0',
    example: {
      question: '¿Cuál es la tasa de paro en Portugal?',
      answer:
        'La tasa de paro en Portugal fue del 5,7 % en septiembre de 2026. En octubre de 2025, fue del 5,9 %.',
      highlight: '5,7 %',
      seriesLabel: 'Tasa de paro, %'
    }
  },
  fr: {
    name: 'Francia',
    office: 'Instituto Nacional de Estadística y Estudios Económicos',
    licence: 'Licencia abierta 2.0 (Etalab)',
    example: {
      question: '¿Cuál es la tasa de inflación en Francia?',
      answer:
        'Los precios de consumo en Francia subieron un 3,0 % en los 12 meses hasta septiembre de 2026. En octubre de 2025, la subida anual fue del 0,9 %.',
      highlight: '3,0 %',
      seriesLabel: consumerPrices
    }
  },
  gb: {
    name: 'Reino Unido',
    office: 'Oficina Nacional de Estadística del Reino Unido',
    licence: 'Open Government Licence v3.0',
    example: {
      question: '¿Cuál es la tasa de inflación en el Reino Unido?',
      answer:
        'Los precios de consumo en el Reino Unido subieron un 3,6 % en los 12 meses hasta octubre de 2026. En noviembre de 2025, la subida anual fue del 3,2 %.',
      highlight: '3,6 %',
      seriesLabel: consumerPrices
    }
  },
  be: {
    name: 'Bélgica',
    office: 'Statbel, la oficina belga de estadística',
    licence: 'CC BY 4.0',
    example: {
      question: '¿Cuál es la tasa de inflación en Bélgica?',
      answer:
        'Los precios de consumo en Bélgica (IPCA) subieron un 5,2 % en los 12 meses hasta octubre de 2026. En noviembre de 2025, la subida anual fue del 2,6 %.',
      highlight: '5,2 %',
      seriesLabel: 'Precios de consumo (IPCA), variación en 12 meses, %'
    }
  },
  cz: {
    name: 'Chequia',
    office: 'Oficina Checa de Estadística',
    licence: 'CC BY 4.0',
    example: {
      question: '¿Cuál es la tasa de inflación en Chequia?',
      answer:
        'Los precios de consumo en Chequia subieron un 2,4 % en los 12 meses hasta octubre de 2026. En noviembre de 2025, la subida anual fue del 2,1 %.',
      highlight: '2,4 %',
      seriesLabel: consumerPrices
    }
  },
  lt: {
    name: 'Lituania',
    office: 'Agencia Estatal de Datos (Estadística de Lituania)',
    licence: 'Reutilización libre citando la fuente y la fecha de consulta',
    example: {
      question: '¿Cuál es la tasa de inflación en Lituania?',
      answer:
        'Los precios de consumo en Lituania subieron un 6,7 % en los 12 meses hasta octubre de 2026. En noviembre de 2025, la subida anual fue del 3,8 %.',
      highlight: '6,7 %',
      seriesLabel: consumerPrices
    }
  },
  br: {
    name: 'Brasil',
    office: 'Instituto Brasileño de Geografía y Estadística',
    licence: 'Datos abiertos, uso libre citando la fuente',
    example: {
      question: '¿Cuál es la tasa de inflación en Brasil?',
      answer:
        'Los precios de consumo en Brasil (IPCA) subieron un 4,63 % en los 12 meses hasta octubre de 2026. En noviembre de 2025, la subida anual fue del 4,46 %.',
      highlight: '4,63 %',
      seriesLabel: 'Precios de consumo (IPCA), variación en 12 meses, %'
    }
  },
  pl: {
    name: 'Polonia',
    office: 'Oficina Central de Estadística de Polonia',
    licence: 'CC BY 4.0',
    example: {
      question: '¿Cuál es la tasa de paro en Polonia?',
      answer:
        'La tasa de paro registrado en Polonia fue del 5,8 % en octubre de 2026. En octubre de 2025, fue del 5,6 %.',
      highlight: '5,8 %',
      seriesLabel: 'Tasa de paro registrado, %'
    }
  },
  ch: {
    name: 'Suiza',
    office: 'Oficina Federal de Estadística de Suiza',
    licence: 'Uso libre, citando la fuente',
    example: {
      question: '¿Cuántas personas viven en Suiza?',
      answer:
        'Suiza tenía 9.127.125 residentes permanentes a finales de 2025. A finales de 2024 eran 9.051.029.',
      highlight: '9.127.125',
      seriesLabel: 'Población residente permanente, personas'
    }
  }
};
