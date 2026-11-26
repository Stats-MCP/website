import type { UiStrings } from '@/i18n/ui';

export const sq: UiStrings = {
  seo: {
    home: {
      title: 'Statistika zyrtare për asistentët e IA-së — StatsMCP',
      description:
        'Lidhni Claude, ChatGPT dhe Cursor me zyrat kombëtare të statistikave dhe Eurostat përmes një serveri MCP falas, vetëm për lexim. Çdo përgjigje citon burimin.'
    },
    privacy: {
      title: 'Privatësia: pa regjistra, pa cookies, pa llogari — StatsMCP',
      description:
        'StatsMCP nuk regjistron asgjë: pa regjistra kërkesash, pa cookies, pa mjete analitike. Lexoni çfarë bëjnë pika e qasjes dhe ky uebsajt me të dhënat tuaja.'
    },
    countries: {
      title: 'Pikat e qasjes MCP për çdo zyrë statistikore — StatsMCP',
      description:
        'Pika e qasjes MCP, gjuhët e të dhënave, numri i tabelave dhe licenca e çdo zyre statistikore në StatsMCP. Kopjoni një pikë qasjeje ose lidhni të gjitha zyrat.'
    },
    licences: {
      title: 'Licencat e të dhënave të statistikave zyrtare — StatsMCP',
      description:
        'Licenca e të dhënave dhe rregullat e atribuimit të çdo zyre statistikore në StatsMCP, me lidhje te kushtet zyrtare të ripërdorimit për secilin vend.'
    },
    notFound: {
      title: 'Faqja nuk u gjet — StatsMCP',
      description: 'Kjo faqe nuk ekziston në StatsMCP.'
    },
    countryLive: {
      title: '{country}: statistika zyrtare përmes MCP — StatsMCP',
      description:
        '{country}: pyetni Claude, ChatGPT ose Cursor për statistikat zyrtare nga {database} ({office}). Pikë qasjeje MCP falas, me burime.'
    },
    countryPlanned: {
      title: '{country}: statistika zyrtare përmes MCP — StatsMCP',
      description:
        '{country}: statistikat zyrtare për Claude, ChatGPT dhe asistentë të tjerë të IA-së vijnë së shpejti në StatsMCP. Ndiqni planin në GitHub.'
    },
    countryCard: '{country}: statistika për asistentët e IA-së',
    figureNumber: 'Figura 1'
  },
  nav: {
    tagline: 'I pavarur · Me burim të hapur',
    howItWorks: 'Si funksionon',
    connect: 'Lidhja',
    countries: 'Vendet',
    faq: 'Pyetje',
    language: 'Gjuha',
    github: 'Jepni një yll në GitHub',
    menu: 'Menyja'
  },
  hero: {
    eyebrow: 'Falas dhe me burim të hapur',
    addToClaude: 'Shto në Claude',
    addToChatgpt: 'Shto në ChatGPT',
    allEndpointLabel: 'Një pikë qasjeje për të gjitha vendet',
    otherAssistants: 'Asistentë të tjerë',
    oneCountry:
      'Ju duhet vetëm një vend? Çdo zyrë ka edhe pikën e vet të qasjes.',
    endpointLabel: 'Pika e qasjes',
    countryTabs: 'Vendi',
    status: {
      live: 'Aktiv',
      planned: 'I planifikuar',
      limited: 'Vetëm kërkim'
    },
    limitedNote:
      'Kërkimi i tabelave funksionon. Për momentin, zyra bllokon kërkesat për të dhëna nga ofruesi ynë i hostimit. Paketa npm funksionon plotësisht.',
    privacy: 'Pa regjistra · Pa llogari · Pa cookies'
  },
  copy: { copy: 'Kopjo', copied: 'U kopjua' },
  home: {
    title: '{offices} zyra statistikore, një lidhje e vetme.',
    lead: 'Shtoni një server MCP në asistentin tuaj të IA-së. Pyetni për cilëndo nga {offices} zyrat, nga Sllovenia deri në Australi. Asistenti juaj kërkon në {tables} tabela zyrtare dhe citon burimin.',
    compareQuestion: 'Krahaso papunësinë në Kanada dhe në BE.',
    compareAnswer:
      'Në {period}, papunësia ishte {canada} në Kanada dhe {eu} në BE. Të dyja normat janë të rregulluara sezonalisht.',
    euShort: 'BE',
    tryTitle: 'Provoni të pyesni'
  },
  figure: {
    caption: 'Figura 1 · Shembull bisede',
    you: 'Ju',
    assistant: 'Claude',
    toolCalls: '{count} thirrje mjetesh',
    sourceLabel: 'Burimi:',
    plannedTitle: '{country}: në përgatitje.',
    plannedText:
      'Serveri {database} është hapi i radhës në planin e zhvillimit. Shembujt e përgjigjeve do të shfaqen këtu kur ai të aktivizohet.',
    plannedLink: 'Ndiqni përparimin në GitHub'
  },
  keyFiguresLabel: 'Shifrat kryesore',
  keyFigures: [
    { value: '{live}', label: 'zyra statistikore aktive' },
    { value: '{tables}', label: 'tabela zyrtare në indeksin e kërkimit' },
    { value: '0', label: 'regjistra, llogari ose çelësa API' },
    {
      value: '100%',
      label: 'e rezultateve përmendin burimin dhe japin lidhjen e tabelës'
    }
  ],
  audiences: {
    title: 'Kush e përdor StatsMCP',
    items: [
      {
        who: 'Zhvillues',
        text: 'Shtoni të dhëna zyrtare në agjentin tuaj me një URL të vetme.',
        prompt: 'Cilat komuna daneze u rritën më shpejt në vitin 2025?'
      },
      {
        who: 'Gazetarë',
        text: 'Verifikoni një shifër dhe merrni lidhjen e tabelës për artikullin tuaj.',
        prompt: 'A është papunësia në Finlandë më e lartë se një vit më parë?'
      },
      {
        who: 'Analistë',
        text: 'Krahasoni vende pa shkarkuar fletëllogaritëse.',
        prompt:
          'Krahaso çmimet e banesave në Norvegji dhe Irlandë që nga viti 2020.'
      },
      {
        who: 'Studiues',
        text: 'Gjeni tabelën e duhur, kodet dhe licencën e saj.',
        prompt: 'Cila tabelë ka lindjet sipas moshës së nënës në Islandë?'
      }
    ]
  },
  howItWorks: {
    title: 'Si funksionon',
    stepLabel: 'Hapi',
    steps: [
      {
        tool: 'search_tables',
        title: 'Gjetja e tabelës',
        text: 'Asistenti kërkon me fjalë kyçe në mijëra tabela zyrtare.'
      },
      {
        tool: 'get_table_metadata',
        title: 'Leximi i variablave',
        text: 'Lexon periudhat, rajonet dhe treguesit, dhe gjen kodet.'
      },
      {
        tool: 'query_table',
        title: 'Marrja e shifrave',
        text: 'Merr të dhënat me etiketa të lexueshme, burimin dhe lidhjen e tabelës.'
      }
    ]
  },
  connect: {
    title: 'Lidhuni për më pak se një minutë',
    meta: 'Streamable HTTP · vetëm lexim · pa llogari · 60 kërkesa/min',
    clientTabs: 'Klienti',
    otherClients: 'Klientë të tjerë',
    runLocally: 'Ekzekutim lokal',
    allCountries: 'çdo vend',
    oneOfficeLink: 'Lidhuni vetëm me një zyrë',
    guideLink: 'Udhëzues hap pas hapi'
  },
  countryPage: {
    title: '{country}: statistikat zyrtare në asistentin tuaj të IA-së.',
    leadIndexed:
      'Kërkoni në {tables} tabela nga {office}. Licenca: {licence}. Falas, pa llogari.',
    leadOffice:
      'Kërkoni në tabelat që publikon {office}. Licenca: {licence}. Falas, pa llogari.',
    seeAll: 'Shihni të gjitha {count} burimet',
    popularTables: 'Tabelat më të përdorura'
  },
  countries: {
    title: 'Vendet',
    headers: {
      code: 'Kodi',
      country: 'Vendi',
      source: 'Burimi zyrtar',
      languages: 'Gjuhët',
      licence: 'Licenca e të dhënave',
      endpoint: 'Pika e qasjes',
      status: 'Statusi',
      tables: 'Tabelat'
    },
    details: 'Detajet',
    propose: 'Mungon vendi juaj?',
    proposeLink: 'Propozojeni në GitHub.',
    tableCount: '{count} tabela',
    officeSearch: 'Kërkimi i zyrës',
    compareAll: 'Të gjitha pikat e qasjes dhe mbulimi',
    pageTitle: '{offices} zyra. Lidhuni me të gjitha ose vetëm me një.',
    pageIntro:
      'Një pikë qasjeje ju lidh me të gjitha zyrat. Për të përdorur vetëm një zyrë, kopjoni pikën e saj të qasjes më poshtë.',
    tablesNote:
      'Tabelat: tabelat në indeksin tonë të kërkimit. Kërkimi i zyrës: serveri përdor kërkimin e vetë zyrës.'
  },
  faq: {
    title: 'Pyetje',
    items: [
      {
        question: 'A është falas?',
        answer:
          'Po. Pikat e qasjes që hostojmë ne janë falas, me një kufi prej 60 kërkesash në minutë. Kodi është nën licencën MIT.'
      },
      {
        question: 'A është StatsMCP zyrtar?',
        answer:
          'Jo. StatsMCP është i pavarur dhe nuk është i lidhur me asnjë zyrë statistikore dhe nuk është i miratuar nga asnjëra prej tyre. Të dhënat vijnë drejtpërdrejt nga API-ja publike e secilës zyrë.'
      },
      {
        question: 'A i ruani pyetjet e mia?',
        answer:
          'Jo. Nuk mbajmë regjistra dhe ky uebsajt nuk përdor cookies ose mjete analitike. Asistenti juaj i dërgon serverit tonë vetëm fjalë kërkimi dhe kode tabelash. Ofruesi juaj i IA-së e sheh gjithsesi bisedën tuaj. Lexoni faqen e privatësisë.'
      },
      {
        question: 'A mund të lidh disa vende?',
        answer:
          'Po. Lidhni https://statsmcp.dev/mcp një herë dhe pyetni për cilindo vend. Për të përdorur vetëm një zyrë, lidhni pikën e saj të qasjes nga faqja Vendet.',
        link: 'countries/'
      },
      {
        question: 'A mund ta ekzekutoj në kompjuterin tim?',
        answer:
          'Po. Serverët janë në npm. Te seksioni Lidhja, hapni skedën «Ekzekutim lokal». Atëherë pyetjet tuaja shkojnë vetëm te zyra statistikore.'
      },
      {
        question: 'Si mund të shtohet vendi im?',
        answer:
          'Hapni një issue në GitHub. Mund të shtojmë shumicën e zyrave që kanë një API publike.'
      }
    ]
  },
  footer: {
    disclaimer:
      'Nuk është i lidhur me asnjë zyrë statistikore dhe nuk është i miratuar nga asnjëra prej tyre.',
    product: 'Produkti',
    openSource: 'Burim i hapur',
    legal: 'Informacione ligjore',
    documentation: 'Dokumentacioni',
    licences: 'Licencat e të dhënave sipas vendit',
    privacy: 'Privatësia',
    security: 'Siguria',
    builtBy: 'Ndërtuar nga',
    about: 'Rreth nesh',
    guides: 'Udhëzuesit e konfigurimit',
    terms: 'Kushtet e përdorimit',
    contact: 'Kontakti'
  },
  privacy: {
    title: 'Privatësia',
    intro: 'StatsMCP nuk i regjistron kërkesat tuaja.',
    points: [
      'Pika e qasjes që hostojmë ne nuk shkruan regjistra. Nuk i ruajmë pyetjet tuaja, thirrjet e mjeteve ose rezultatet.',
      'Kufizuesi i kërkesave numëron kërkesat e çdo adrese IP gjatë një minute. Pas kësaj nuk i mban më.',
      'Ky uebsajt nuk përdor cookies, mjete analitike ose skripte të palëve të treta. Fontet ndodhen në serverin tonë.',
      'Cloudflare operon pikën e qasjes dhe këtë uebsajt. Cloudflare i përpunon kërkesat si ofruesi ynë i hostimit, sipas politikës së privatësisë së Cloudflare.',
      'Zyrat statistikore marrin kërkesat për të dhëna që serveri u dërgon API-ve të tyre. Këto kërkesa nuk përmbajnë adresën tuaj IP.',
      'Ofruesi i asistentit tuaj të IA-së, për shembull Anthropic ose OpenAI, e sheh bisedën tuaj sipas kushteve të veta.'
    ],
    questions: 'Pyetje: hapni një issue në GitHub.'
  },
  licences: {
    title: 'Licencat e të dhënave',
    intro:
      'Kodi i StatsMCP është nën licencën MIT. Të dhënat i përkasin secilës zyrë statistikore dhe zbatohen kushtet e saj.',
    attribution:
      'Nëse llogaritni shifra të reja nga të dhënat, tregojeni këtë, për shembull: «Burimi: SURS / Llogaritur nga <ju>».'
  },
  notFound: {
    title: 'Faqja nuk u gjet',
    text: 'Kjo faqe nuk ekziston.',
    home: 'Shkoni te faqja kryesore'
  }
};
