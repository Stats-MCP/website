import type { UiStrings } from '@/i18n/ui';

export const es: UiStrings = {
  seo: {
    home: {
      title: 'Servidor MCP de estadísticas oficiales para IA — StatsMCP',
      description:
        'Conecta Claude, ChatGPT y Cursor a oficinas nacionales de estadística y Eurostat con un servidor MCP gratuito y de solo lectura. Cada respuesta cita la fuente.'
    },
    privacy: {
      title: 'Privacidad: sin logs, sin cookies, sin registro — StatsMCP',
      description:
        'StatsMCP no guarda nada: ni logs de peticiones, ni cookies, ni analítica. Consulta qué hacen el endpoint y esta web con tus datos.'
    },
    countries: {
      title: 'Endpoints MCP de cada oficina de estadística — StatsMCP',
      description:
        'El endpoint MCP, los idiomas de los datos, el número de tablas y la licencia de cada oficina de StatsMCP. Copia un endpoint o conéctate a todas a la vez.'
    },
    licences: {
      title: 'Licencias de datos de estadísticas oficiales — StatsMCP',
      description:
        'La licencia de datos y las normas de atribución de cada oficina de estadística de StatsMCP, con enlaces a las condiciones oficiales de reutilización.'
    },
    notFound: {
      title: 'Página no encontrada — StatsMCP',
      description: 'Esta página no existe en StatsMCP.'
    },
    countryLive: {
      title: '{country}: servidor MCP de estadísticas — StatsMCP',
      description:
        '{country}: consulta en Claude, ChatGPT o Cursor las estadísticas oficiales de {database} ({office}). Endpoint MCP gratis y con fuentes.'
    },
    countryPlanned: {
      title: '{country}: servidor MCP de estadísticas — StatsMCP',
      description:
        '{country}: las estadísticas oficiales para Claude, ChatGPT y otros asistentes de IA llegarán pronto a StatsMCP. Sigue la hoja de ruta en GitHub.'
    },
    countryCard: '{country}: estadísticas para asistentes de IA',
    figureNumber: 'Figura 1'
  },
  nav: {
    tagline: 'Independiente · Código abierto',
    howItWorks: 'Cómo funciona',
    connect: 'Conectar',
    countries: 'Países',
    faq: 'FAQ',
    language: 'Idioma',
    github: 'Danos una estrella en GitHub',
    menu: 'Menú'
  },
  hero: {
    eyebrow: 'Gratis y de código abierto',
    addToClaude: 'Añadir a Claude',
    addToChatgpt: 'Añadir a ChatGPT',
    allEndpointLabel: 'Un solo endpoint para todos los países',
    otherAssistants: 'Otros asistentes',
    oneCountry:
      '¿Solo necesitas un país? Cada oficina tiene también su propio endpoint.',
    endpointLabel: 'Endpoint',
    countryTabs: 'País',
    status: { live: 'Activo', planned: 'Previsto', limited: 'Solo búsqueda' },
    limitedNote:
      'La búsqueda de tablas funciona. De momento, la oficina bloquea las peticiones de datos que llegan desde nuestro proveedor de alojamiento. El paquete npm funciona por completo.',
    privacy: 'Sin logs · Sin registro · Sin cookies'
  },
  copy: { copy: 'Copiar', copied: 'Copiado' },
  home: {
    title: '{offices} oficinas de estadística, una sola conexión.',
    lead: 'Añade un servidor MCP a tu asistente de IA. Pregunta por cualquiera de las {offices} oficinas, de Eslovenia a Australia. Tu asistente busca en {tables} tablas oficiales y cita la fuente.',
    compareQuestion: 'Compara el paro en Canadá y en la UE.',
    compareAnswer:
      'En {period}, la tasa de paro era del {canada} en Canadá y del {eu} en la UE. Las dos tasas están desestacionalizadas.',
    euShort: 'UE',
    tryTitle: 'Prueba a preguntar'
  },
  figure: {
    caption: 'Figura 1 · Ejemplo de conversación',
    you: 'Tú',
    assistant: 'Claude',
    toolCalls: '{count} llamadas a herramientas',
    sourceLabel: 'Fuente:',
    plannedTitle: '{country}: próximamente.',
    plannedText:
      'El servidor de {database} es el siguiente en la hoja de ruta. Aquí verás respuestas de ejemplo cuando esté activo.',
    plannedLink: 'Sigue el progreso en GitHub'
  },
  keyFiguresLabel: 'Cifras clave',
  keyFigures: [
    { value: '{live}', label: 'oficinas de estadística activas' },
    { value: '{tables}', label: 'tablas oficiales en el índice de búsqueda' },
    { value: '0', label: 'logs, cuentas o claves de API' },
    {
      value: '100 %',
      label: 'de los resultados citan la fuente y enlazan la tabla'
    }
  ],
  audiences: {
    title: 'Quién usa StatsMCP',
    items: [
      {
        who: 'Desarrolladores',
        text: 'Añade datos oficiales a tu agente con una sola URL.',
        prompt: '¿Qué municipios daneses crecieron más en 2025?'
      },
      {
        who: 'Periodistas',
        text: 'Comprueba una cifra y consigue el enlace a la tabla para tu artículo.',
        prompt: '¿El paro en Finlandia es más alto que hace un año?'
      },
      {
        who: 'Analistas',
        text: 'Compara países sin descargar hojas de cálculo.',
        prompt:
          'Compara los precios de la vivienda en Noruega e Irlanda desde 2020.'
      },
      {
        who: 'Investigadores',
        text: 'Encuentra la tabla correcta, sus códigos y su licencia.',
        prompt:
          '¿Qué tabla recoge los nacimientos por edad de la madre en Islandia?'
      }
    ]
  },
  howItWorks: {
    title: 'Cómo funciona',
    stepLabel: 'Paso',
    steps: [
      {
        tool: 'search_tables',
        title: 'Encontrar la tabla',
        text: 'El asistente busca por palabra clave entre miles de tablas oficiales.'
      },
      {
        tool: 'get_table_metadata',
        title: 'Leer las variables',
        text: 'Lee los periodos, las regiones y las medidas, y encuentra los códigos.'
      },
      {
        tool: 'query_table',
        title: 'Obtener las cifras',
        text: 'Obtiene los datos con etiquetas legibles, la fuente y un enlace a la tabla.'
      }
    ]
  },
  connect: {
    title: 'Conéctate en menos de un minuto',
    meta: 'Streamable HTTP · solo lectura · sin inicio de sesión · 60 peticiones/min',
    clientTabs: 'Cliente',
    otherClients: 'Otros clientes',
    runLocally: 'Ejecutar en local',
    allCountries: 'cualquier país',
    oneOfficeLink: 'Conectarse solo a una oficina',
    guideLink: 'Guía paso a paso'
  },
  countryPage: {
    title: '{country}: estadísticas oficiales en tu asistente de IA.',
    leadIndexed:
      'Busca en {tables} tablas. Fuente: {office}. Licencia: {licence}. Gratis y sin registro.',
    leadOffice:
      'Busca en las tablas de la oficina. Fuente: {office}. Licencia: {licence}. Gratis y sin registro.',
    seeAll: 'Ver las {count} fuentes',
    popularTables: 'Tablas populares'
  },
  countries: {
    title: 'Países',
    headers: {
      code: 'Código',
      country: 'País',
      source: 'Fuente oficial',
      languages: 'Idiomas',
      licence: 'Licencia de datos',
      endpoint: 'Endpoint',
      status: 'Estado',
      tables: 'Tablas'
    },
    details: 'Detalles',
    propose: '¿Falta tu país?',
    proposeLink: 'Propónlo en GitHub.',
    tableCount: '{count} tablas',
    officeSearch: 'Búsqueda de la oficina',
    compareAll: 'Todos los endpoints y su cobertura',
    pageTitle: '{offices} oficinas. Conéctate a todas o solo a una.',
    pageIntro:
      'Un solo endpoint te conecta a todas las oficinas. Para usar solo una oficina, copia su endpoint aquí abajo.',
    tablesNote:
      'Tablas: tablas de nuestro índice de búsqueda. Búsqueda de la oficina: el servidor usa el buscador propio de la oficina.'
  },
  faq: {
    title: 'Preguntas',
    items: [
      {
        question: '¿Es gratis?',
        answer:
          'Sí. Los endpoints alojados son gratuitos, con un límite de 60 peticiones por minuto. El código tiene licencia MIT.'
      },
      {
        question: '¿StatsMCP es oficial?',
        answer:
          'No. StatsMCP es independiente: no está afiliado a ninguna oficina de estadística ni cuenta con su respaldo. Los datos vienen directamente de la API pública de cada oficina.'
      },
      {
        question: '¿Guardáis mis preguntas?',
        answer:
          'No. No guardamos logs, y esta web no usa cookies ni analítica. Tu asistente solo envía a nuestro servidor palabras de búsqueda y códigos de tabla. Tu proveedor de IA sí ve tu conversación. Consulta la página de privacidad.'
      },
      {
        question: '¿Puedo conectar varios países?',
        answer:
          'Sí. Conecta https://statsmcp.dev/mcp una sola vez y pregunta por cualquier país. Para usar solo una oficina, conecta su propio endpoint desde la página Países.',
        link: 'countries/'
      },
      {
        question: '¿Puedo ejecutarlo en mi propio ordenador?',
        answer:
          'Sí. Los servidores están en npm. Abre la pestaña «Ejecutar en local» en Conectar. Así, tus preguntas solo llegan a la oficina de estadística.'
      },
      {
        question: '¿Cómo se puede añadir mi país?',
        answer:
          'Abre un issue en GitHub. Podemos añadir la mayoría de las oficinas que tienen una API pública.'
      }
    ]
  },
  footer: {
    disclaimer: 'Sin afiliación ni respaldo de ninguna oficina de estadística.',
    product: 'Producto',
    openSource: 'Código abierto',
    legal: 'Legal',
    documentation: 'Documentación',
    licences: 'Licencias de datos por país',
    privacy: 'Privacidad',
    security: 'Seguridad',
    builtBy: 'Creado por',
    about: 'Acerca de',
    guides: 'Guías de configuración',
    terms: 'Condiciones del servicio',
    contact: 'Contacto'
  },
  privacy: {
    title: 'Privacidad',
    intro: 'StatsMCP no guarda logs de tus peticiones.',
    points: [
      'El endpoint alojado no escribe logs. No guardamos tus preguntas, las llamadas a herramientas ni los resultados.',
      'El limitador de peticiones cuenta las peticiones de cada dirección IP durante un minuto. Después no las conserva.',
      'Esta web no usa cookies, analítica ni scripts de terceros. Las fuentes tipográficas están en nuestro propio servidor.',
      'Cloudflare gestiona el endpoint y esta web. Cloudflare procesa las peticiones como nuestro proveedor de alojamiento, según la política de privacidad de Cloudflare.',
      'Las oficinas de estadística reciben las peticiones de datos que el servidor envía a sus API. Estas peticiones no contienen tu dirección IP.',
      'El proveedor de tu asistente de IA, por ejemplo Anthropic u OpenAI, ve tu conversación según sus propias condiciones.'
    ],
    questions: '¿Tienes preguntas? Abre un issue en GitHub.'
  },
  licences: {
    title: 'Licencias de datos',
    intro:
      'El código de StatsMCP tiene licencia MIT. Los datos pertenecen a cada oficina de estadística y se aplican sus condiciones.',
    attribution:
      'Si calculas cifras nuevas a partir de los datos, indícalo. Por ejemplo: «Fuente: SURS / Cálculos de <tu nombre>».'
  },
  notFound: {
    title: 'Página no encontrada',
    text: 'Esta página no existe.',
    home: 'Ir a la página de inicio'
  }
};
