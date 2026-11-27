import type { UiStrings } from '@/i18n/ui';

export const lt: UiStrings = {
  seo: {
    home: {
      title: 'Oficialioji statistika DI asistentams per MCP — StatsMCP',
      description:
        'Prijunkite Claude, ChatGPT ir Cursor prie nacionalinių statistikos tarnybų ir Eurostato vienu nemokamu tik skaitymo MCP serveriu. Visada nurodomas šaltinis.'
    },
    privacy: {
      title: 'Privatumas: be žurnalų, slapukų ir registracijos — StatsMCP',
      description:
        'StatsMCP nekaupia užklausų žurnalų, nenaudoja slapukų ir analitikos. Sužinokite, ką prieigos taškas ir ši svetainė daro su jūsų duomenimis.'
    },
    countries: {
      title: 'Statistikos tarnybų MCP prieigos taškai — StatsMCP',
      description:
        'Kiekvienos StatsMCP tarnybos MCP prieigos taškas, duomenų kalbos, lentelių skaičius ir licencija. Prijunkite vieną tarnybą arba visas iš karto.'
    },
    licences: {
      title: 'Oficialiosios statistikos duomenų licencijos — StatsMCP',
      description:
        'Kiekvienos StatsMCP statistikos tarnybos duomenų licencija ir šaltinio nurodymo taisyklės su nuorodomis į oficialias pakartotinio naudojimo sąlygas.'
    },
    notFound: {
      title: 'Puslapis nerastas — StatsMCP',
      description: 'Šio puslapio StatsMCP svetainėje nėra.'
    },
    countryLive: {
      title: '{country}: oficialioji statistika per MCP — StatsMCP',
      description:
        '{country}: oficialioji statistika iš {database} ({office}) per Claude, ChatGPT ar Cursor. Nemokamas MCP serveris su šaltiniais.'
    },
    countryPlanned: {
      title: '{country}: oficialioji statistika per MCP — StatsMCP',
      description:
        '{country}: oficialioji statistika Claude, ChatGPT ir kitiems DI asistentams netrukus atsiras StatsMCP. Sekite darbų planą GitHub platformoje.'
    },
    countryCard: '{country}: statistika DI asistentams',
    figureNumber: '1 pav.'
  },
  nav: {
    tagline: 'Nepriklausomas · Atvirasis kodas',
    howItWorks: 'Kaip tai veikia',
    connect: 'Prijungimas',
    countries: 'Šalys',
    faq: 'DUK',
    language: 'Kalba',
    github: 'Pažymėkite žvaigždute GitHub platformoje',
    menu: 'Meniu'
  },
  hero: {
    eyebrow: 'Nemokamas ir atvirojo kodo',
    addToClaude: 'Pridėti prie Claude',
    addToChatgpt: 'Pridėti prie ChatGPT',
    allEndpointLabel: 'Vienas prieigos taškas visoms šalims',
    otherAssistants: 'Kiti asistentai',
    oneCountry:
      'Reikia tik vienos šalies? Kiekviena tarnyba turi ir savo prieigos tašką.',
    endpointLabel: 'Prieigos taškas',
    countryTabs: 'Šalis',
    status: { live: 'Veikia', planned: 'Planuojama', limited: 'Tik paieška' },
    limitedNote:
      'Lentelių paieška veikia. Šiuo metu tarnyba blokuoja duomenų užklausas iš mūsų prieglobos serverio. npm paketas veikia visiškai.',
    privacy: 'Be žurnalų · Be registracijos · Be slapukų'
  },
  copy: { copy: 'Kopijuoti', copied: 'Nukopijuota' },
  home: {
    title: 'Statistikos tarnybų – {offices}, prijungimas – vienas.',
    lead: 'Pridėkite vieną MCP serverį prie savo DI asistento. Klauskite apie bet kurią tarnybą (iš viso {offices}) – nuo Slovėnijos iki Australijos. Jūsų asistentas ieško oficialiose lentelėse (iš viso {tables}) ir nurodo šaltinį.',
    compareQuestion: 'Palyginkite nedarbo lygį Kanadoje ir ES.',
    compareAnswer:
      '{period} duomenimis, nedarbo lygis Kanadoje buvo {canada}, o ES – {eu}. Abu rodikliai sezoniškai pakoreguoti.',
    euShort: 'ES',
    tryTitle: 'Pabandykite paklausti'
  },
  figure: {
    caption: '1 pav. · Pokalbio pavyzdys',
    you: 'Jūs',
    assistant: 'Claude',
    toolCalls: 'Įrankių iškvietimai: {count}',
    sourceLabel: 'Šaltinis:',
    plannedTitle: '{country}: planuojama.',
    plannedText:
      '{database} serveris – kitas darbų plano žingsnis. Atsakymų pavyzdžiai čia atsiras, kai jis pradės veikti.',
    plannedLink: 'Sekite eigą GitHub platformoje'
  },
  keyFiguresLabel: 'Pagrindiniai skaičiai',
  keyFigures: [
    { value: '{live}', label: 'veikiančių statistikos tarnybų skaičius' },
    { value: '{tables}', label: 'oficialių lentelių paieškos indekse' },
    { value: '0', label: 'žurnalų, paskyrų ar API raktų' },
    {
      value: '100 %',
      label: 'rezultatų nurodo šaltinį ir pateikia nuorodą į lentelę'
    }
  ],
  audiences: {
    title: 'Kas naudoja StatsMCP',
    items: [
      {
        who: 'Programuotojai',
        text: 'Pridėkite oficialius duomenis prie savo agento vienu URL.',
        prompt: 'Kurios Danijos savivaldybės 2025 m. augo sparčiausiai?'
      },
      {
        who: 'Žurnalistai',
        text: 'Patikrinkite skaičių ir gaukite nuorodą į lentelę savo straipsniui.',
        prompt: 'Ar nedarbas Suomijoje didesnis nei prieš metus?'
      },
      {
        who: 'Analitikai',
        text: 'Palyginkite šalis neatsisiųsdami skaičiuoklių.',
        prompt: 'Palyginkite būsto kainas Norvegijoje ir Airijoje nuo 2020 m.'
      },
      {
        who: 'Tyrėjai',
        text: 'Raskite tinkamą lentelę, jos kodus ir licenciją.',
        prompt:
          'Kurioje lentelėje yra Islandijos gimimų duomenys pagal motinos amžių?'
      }
    ]
  },
  howItWorks: {
    title: 'Kaip tai veikia',
    stepLabel: 'Žingsnis',
    steps: [
      {
        tool: 'search_tables',
        title: 'Lentelės paieška',
        text: 'Asistentas pagal raktinius žodžius ieško tarp tūkstančių oficialių lentelių.'
      },
      {
        tool: 'get_table_metadata',
        title: 'Kintamųjų nuskaitymas',
        text: 'Jis nuskaito laikotarpius, regionus ir rodiklius bei randa jų kodus.'
      },
      {
        tool: 'query_table',
        title: 'Duomenų gavimas',
        text: 'Jis gauna duomenis su aiškiais pavadinimais, šaltiniu ir nuoroda į lentelę.'
      }
    ]
  },
  connect: {
    title: 'Prijunkite per mažiau nei minutę',
    meta: 'Streamable HTTP · tik skaitymas · be paskyros · 60 užklausų/min.',
    clientTabs: 'Klientas',
    otherClients: 'Kiti klientai',
    runLocally: 'Vietinis paleidimas',
    allCountries: 'bet kuri šalis',
    oneOfficeLink: 'Prijungti tik vieną tarnybą',
    guideLink: 'Išsamus vadovas'
  },
  countryPage: {
    title: '{country}: oficialioji statistika jūsų DI asistente.',
    leadIndexed:
      'Ieškokite oficialiose lentelėse (iš viso {tables}). Šaltinis: {office}. Licencija: {licence}. Nemokamai, be registracijos.',
    leadOffice:
      'Ieškokite tarnybos lentelėse. Šaltinis: {office}. Licencija: {licence}. Nemokamai, be registracijos.',
    seeAll: 'Visi šaltiniai ({count})',
    popularTables: 'Populiarios lentelės'
  },
  countries: {
    title: 'Šalys',
    headers: {
      code: 'Kodas',
      country: 'Šalis',
      source: 'Oficialus šaltinis',
      languages: 'Kalbos',
      licence: 'Duomenų licencija',
      endpoint: 'Prieigos taškas',
      status: 'Būsena',
      tables: 'Lentelės'
    },
    details: 'Išsamiau',
    propose: 'Nėra jūsų šalies?',
    proposeLink: 'Pasiūlykite ją GitHub platformoje.',
    tableCount: 'Lentelės: {count}',
    officeSearch: 'Tarnybos paieška',
    compareAll: 'Visi prieigos taškai ir aprėptis',
    pageTitle: 'Tarnybų – {offices}. Prijunkite visas arba vieną.',
    pageIntro:
      'Vienas prieigos taškas prijungia jus prie visų tarnybų. Jei norite naudoti tik vieną tarnybą, nukopijuokite jos prieigos tašką žemiau.',
    tablesNote:
      'Lentelės: lentelės mūsų paieškos indekse. Tarnybos paieška: serveris naudoja pačios tarnybos paiešką.'
  },
  faq: {
    title: 'Klausimai',
    items: [
      {
        question: 'Ar tai nemokama?',
        answer:
          'Taip. Talpinami prieigos taškai yra nemokami, jiems taikomas 60 užklausų per minutę limitas. Kodas platinamas pagal MIT licenciją.'
      },
      {
        question: 'Ar StatsMCP yra oficialus?',
        answer:
          'Ne. StatsMCP yra nepriklausomas projektas, nesusijęs su jokia statistikos tarnyba ir jokios tarnybos nepatvirtintas. Duomenys gaunami tiesiai iš kiekvienos tarnybos viešosios API.'
      },
      {
        question: 'Ar saugote mano klausimus?',
        answer:
          'Ne. Nekaupiame jokių žurnalų, o ši svetainė nenaudoja slapukų ir analitikos. Jūsų asistentas į mūsų serverį siunčia tik paieškos žodžius ir lentelių kodus. Jūsų DI paslaugų teikėjas vis tiek mato jūsų pokalbį. Skaitykite privatumo puslapį.'
      },
      {
        question: 'Ar galiu prijungti kelias šalis?',
        answer:
          'Taip. Vieną kartą prijunkite https://statsmcp.dev/mcp ir klauskite apie bet kurią šalį. Jei norite naudoti tik vieną tarnybą, prijunkite jos prieigos tašką iš puslapio „Šalys“.',
        link: 'countries/'
      },
      {
        question: 'Ar galiu jį paleisti savo kompiuteryje?',
        answer:
          'Taip. Serveriai yra npm registre. Skiltyje „Prijungimas“ atverkite kortelę „Vietinis paleidimas“. Tada jūsų klausimai keliauja tik į statistikos tarnybą.'
      },
      {
        question: 'Kaip pridėti mano šalį?',
        answer:
          'Pateikite pranešimą (issue) GitHub platformoje. Galime pridėti daugumą tarnybų, kurios turi viešąją API.'
      }
    ]
  },
  footer: {
    disclaimer:
      'Nesusijęs su jokia statistikos tarnyba ir jokios tarnybos nepatvirtintas.',
    product: 'Produktas',
    openSource: 'Atvirasis kodas',
    legal: 'Teisinė informacija',
    documentation: 'Dokumentacija',
    licences: 'Duomenų licencijos pagal šalį',
    privacy: 'Privatumas',
    security: 'Saugumas',
    builtBy: 'Sukūrė',
    about: 'Apie',
    guides: 'Prijungimo vadovai',
    terms: 'Naudojimo sąlygos',
    contact: 'Kontaktai'
  },
  privacy: {
    title: 'Privatumas',
    intro: 'StatsMCP nerašo jūsų užklausų į žurnalus.',
    points: [
      'Talpinamas prieigos taškas nerašo jokių žurnalų. Nesaugome jūsų klausimų, įrankių iškvietimų ar rezultatų.',
      'Užklausų dažnio ribotuvas vieną minutę skaičiuoja kiekvieno IP adreso užklausas. Po to jų nesaugo.',
      'Ši svetainė nenaudoja slapukų, analitikos ir trečiųjų šalių skriptų. Šriftai laikomi mūsų pačių serveryje.',
      'Prieigos taškas ir ši svetainė veikia Cloudflare infrastruktūroje. Cloudflare apdoroja užklausas kaip mūsų prieglobos teikėjas pagal Cloudflare privatumo politiką.',
      'Statistikos tarnybos gauna duomenų užklausas, kurias serveris siunčia į jų API. Šiose užklausose nėra jūsų IP adreso.',
      'Jūsų DI asistento teikėjas, pavyzdžiui, Anthropic ar OpenAI, mato jūsų pokalbį pagal savo sąlygas.'
    ],
    questions: 'Klausimai: pateikite pranešimą (issue) GitHub platformoje.'
  },
  licences: {
    title: 'Duomenų licencijos',
    intro:
      'StatsMCP kodas platinamas pagal MIT licenciją. Duomenys priklauso kiekvienai statistikos tarnybai ir jiems taikomos jos sąlygos.',
    attribution:
      'Jei iš duomenų apskaičiuojate naujus skaičius, tai nurodykite, pavyzdžiui: „Šaltinis: SURS / Apskaičiavo <jūsų vardas>“.'
  },
  notFound: {
    title: 'Puslapis nerastas',
    text: 'Šio puslapio nėra.',
    home: 'Eiti į pradžios puslapį'
  }
};
