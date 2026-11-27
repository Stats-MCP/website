import type { UiStrings } from '@/i18n/ui';

export const cs: UiStrings = {
  seo: {
    home: {
      title: 'MCP server oficiální statistiky pro AI asistenty — StatsMCP',
      description:
        'Připojte Claude, ChatGPT a Cursor k národním statistickým úřadům a Eurostatu přes jeden bezplatný MCP server jen pro čtení. Každá odpověď uvádí zdroj.'
    },
    privacy: {
      title: 'Soukromí: žádné logy, cookies ani registrace — StatsMCP',
      description:
        'StatsMCP nic nezaznamenává: žádné logy požadavků, žádné cookies, žádná analytika. Přečtěte si, co endpoint a tento web dělají s vašimi daty.'
    },
    countries: {
      title: 'MCP endpointy jednotlivých statistických úřadů — StatsMCP',
      description:
        'MCP endpoint, jazyky dat, počet tabulek a licence každého statistického úřadu ve StatsMCP. Zkopírujte jeden endpoint, nebo připojte všechny úřady najednou.'
    },
    licences: {
      title: 'Licence dat oficiální statistiky — StatsMCP',
      description:
        'Licence dat a pravidla uvádění zdroje u každého statistického úřadu ve StatsMCP, s odkazy na oficiální podmínky dalšího užití v jednotlivých zemích.'
    },
    notFound: {
      title: 'Stránka nenalezena — StatsMCP',
      description: 'Tato stránka na StatsMCP neexistuje.'
    },
    countryLive: {
      title: '{country}: oficiální statistika přes MCP — StatsMCP',
      description:
        '{country}: oficiální statistika z databáze {database} ({office}) pro Claude, ChatGPT a Cursor. Bezplatný MCP endpoint se zdroji.'
    },
    countryPlanned: {
      title: '{country}: oficiální statistika přes MCP — StatsMCP',
      description:
        '{country}: oficiální statistika pro Claude, ChatGPT a další AI asistenty brzy přibude do StatsMCP. Sledujte plán vývoje na GitHubu.'
    },
    countryCard: '{country}: statistika pro AI asistenty',
    figureNumber: 'Obrázek 1'
  },
  nav: {
    tagline: 'Nezávislé · Open source',
    howItWorks: 'Jak to funguje',
    connect: 'Připojení',
    countries: 'Země',
    faq: 'Časté dotazy',
    language: 'Jazyk',
    github: 'Dejte hvězdičku na GitHubu',
    menu: 'Menu'
  },
  hero: {
    eyebrow: 'Zdarma a open source',
    addToClaude: 'Přidat do Claude',
    addToChatgpt: 'Přidat do ChatGPT',
    allEndpointLabel: 'Jeden endpoint pro všechny země',
    otherAssistants: 'Další asistenti',
    oneCountry: 'Potřebujete jen jednu zemi? Každý úřad má i vlastní endpoint.',
    endpointLabel: 'Endpoint',
    countryTabs: 'Země',
    status: {
      live: 'V provozu',
      planned: 'Plánováno',
      limited: 'Jen vyhledávání'
    },
    limitedNote:
      'Vyhledávání tabulek funguje. Úřad nyní blokuje požadavky na data z našeho hostingu. Balíček npm funguje plně.',
    privacy: 'Žádné logy · Žádná registrace · Žádné cookies'
  },
  copy: { copy: 'Kopírovat', copied: 'Zkopírováno' },
  home: {
    title: '{offices} statistických úřadů, jedno připojení.',
    lead: 'Přidejte do svého AI asistenta jeden MCP server. Ptejte se na kterýkoli z {offices} úřadů, od Slovinska po Austrálii. Asistent prohledá {tables} oficiálních tabulek a uvede zdroj.',
    compareQuestion: 'Porovnejte nezaměstnanost v Kanadě a v EU.',
    compareAnswer:
      'Údaje za {period}: míra nezaměstnanosti činila {canada} v Kanadě a {eu} v EU. Obě míry jsou sezonně očištěné.',
    euShort: 'EU',
    tryTitle: 'Zkuste se zeptat'
  },
  figure: {
    caption: 'Obrázek 1 · Ukázkový rozhovor',
    you: 'Vy',
    assistant: 'Claude',
    toolCalls: '{count} volání nástrojů',
    sourceLabel: 'Zdroj:',
    plannedTitle: '{country}: připravujeme.',
    plannedText:
      'Server {database} je další na plánu vývoje. Ukázkové odpovědi se zde objeví, jakmile bude spuštěn.',
    plannedLink: 'Sledujte postup na GitHubu'
  },
  keyFiguresLabel: 'Klíčová čísla',
  keyFigures: [
    { value: '{live}', label: 'statistických úřadů v provozu' },
    { value: '{tables}', label: 'oficiálních tabulek ve vyhledávacím indexu' },
    { value: '0', label: 'logů, účtů a API klíčů' },
    { value: '100 %', label: 'výsledků uvádí zdroj a odkazuje na tabulku' }
  ],
  audiences: {
    title: 'Kdo StatsMCP používá',
    items: [
      {
        who: 'Vývojáři',
        text: 'Přidejte oficiální data do svého agenta pomocí jediné URL.',
        prompt: 'Které dánské obce v roce 2025 rostly nejrychleji?'
      },
      {
        who: 'Novináři',
        text: 'Ověřte si číslo a získejte odkaz na tabulku pro svůj článek.',
        prompt: 'Je nezaměstnanost ve Finsku vyšší než před rokem?'
      },
      {
        who: 'Analytici',
        text: 'Porovnávejte země bez stahování excelových souborů.',
        prompt: 'Porovnejte ceny bydlení v Norsku a v Irsku od roku 2020.'
      },
      {
        who: 'Výzkumníci',
        text: 'Najděte správnou tabulku, její kódy a licenci.',
        prompt: 'Ve které tabulce najdu narozené podle věku matky na Islandu?'
      }
    ]
  },
  howItWorks: {
    title: 'Jak to funguje',
    stepLabel: 'Krok',
    steps: [
      {
        tool: 'search_tables',
        title: 'Vyhledání tabulky',
        text: 'Asistent prohledá tisíce oficiálních tabulek podle klíčových slov.'
      },
      {
        tool: 'get_table_metadata',
        title: 'Čtení proměnných',
        text: 'Načte období, regiony a ukazatele a najde jejich kódy.'
      },
      {
        tool: 'query_table',
        title: 'Získání čísel',
        text: 'Získá data se srozumitelnými popisky, zdrojem a odkazem na tabulku.'
      }
    ]
  },
  connect: {
    title: 'Připojení za méně než minutu',
    meta: 'Streamable HTTP · jen pro čtení · bez přihlášení · 60 požadavků/min',
    clientTabs: 'Klient',
    otherClients: 'Další klienti',
    runLocally: 'Spustit lokálně',
    allCountries: 'libovolná země',
    oneOfficeLink: 'Připojit jen jeden úřad',
    guideLink: 'Návod krok za krokem'
  },
  countryPage: {
    title: '{country}: oficiální statistika ve vašem AI asistentovi.',
    leadIndexed:
      'Prohledávejte {tables} tabulek. Zdroj: {office}. Licence dat: {licence}. Zdarma, bez registrace.',
    leadOffice:
      'Prohledávejte tabulky úřadu. Zdroj: {office}. Licence dat: {licence}. Zdarma, bez registrace.',
    seeAll: 'Zobrazit všechny zdroje ({count})',
    popularTables: 'Oblíbené tabulky'
  },
  countries: {
    title: 'Země',
    headers: {
      code: 'Kód',
      country: 'Země',
      source: 'Oficiální zdroj',
      languages: 'Jazyky',
      licence: 'Licence dat',
      endpoint: 'Endpoint',
      status: 'Stav',
      tables: 'Tabulky'
    },
    details: 'Podrobnosti',
    propose: 'Chybí vaše země?',
    proposeLink: 'Navrhněte ji na GitHubu.',
    tableCount: '{count} tabulek',
    officeSearch: 'Vyhledávání úřadu',
    compareAll: 'Všechny endpointy a pokrytí',
    pageTitle: '{offices} úřadů. Připojte se ke všem, nebo jen k jednomu.',
    pageIntro:
      'Jeden endpoint vás připojí ke všem úřadům. Chcete-li používat jen jeden úřad, zkopírujte níže jeho endpoint.',
    tablesNote:
      'Tabulky: tabulky v našem vyhledávacím indexu. Vyhledávání úřadu: server používá vlastní vyhledávání daného úřadu.'
  },
  faq: {
    title: 'Otázky',
    items: [
      {
        question: 'Je to zdarma?',
        answer:
          'Ano. Hostované endpointy jsou zdarma s limitem 60 požadavků za minutu. Kód je pod licencí MIT.'
      },
      {
        question: 'Je StatsMCP oficiální?',
        answer:
          'Ne. StatsMCP je nezávislý projekt, který není spojen s žádným statistickým úřadem ani jím schválen. Data pocházejí přímo z veřejného API jednotlivých úřadů.'
      },
      {
        question: 'Ukládáte moje otázky?',
        answer:
          'Ne. Nevedeme žádné logy a tento web nepoužívá cookies ani analytiku. Váš asistent posílá na náš server jen hledaná slova a kódy tabulek. Váš poskytovatel AI vaši konverzaci přesto vidí. Přečtěte si stránku o ochraně soukromí.'
      },
      {
        question: 'Mohu připojit více zemí?',
        answer:
          'Ano. Připojte jednou https://statsmcp.dev/mcp a ptejte se na kteroukoli zemi. Chcete-li používat jen jeden úřad, připojte jeho vlastní endpoint ze stránky Země.',
        link: 'countries/'
      },
      {
        question: 'Mohu StatsMCP spustit na vlastním počítači?',
        answer:
          'Ano. Servery jsou na npm. V části Připojení otevřete kartu Spustit lokálně. Vaše otázky pak putují jen ke statistickému úřadu.'
      },
      {
        question: 'Jak lze přidat mou zemi?',
        answer:
          'Založte issue na GitHubu. Většinu úřadů, které mají veřejné API, umíme přidat.'
      }
    ]
  },
  footer: {
    disclaimer: 'Není spojeno s žádným statistickým úřadem ani jím schváleno.',
    product: 'Produkt',
    openSource: 'Open source',
    legal: 'Právní informace',
    documentation: 'Dokumentace',
    licences: 'Licence dat podle zemí',
    privacy: 'Ochrana soukromí',
    security: 'Zabezpečení',
    builtBy: 'Autor:',
    about: 'O projektu',
    guides: 'Návody k nastavení',
    terms: 'Podmínky používání',
    contact: 'Kontakt'
  },
  privacy: {
    title: 'Ochrana soukromí',
    intro: 'StatsMCP vaše požadavky nezaznamenává.',
    points: [
      'Hostovaný endpoint nezapisuje žádné logy. Neukládáme vaše otázky, volání nástrojů ani výsledky.',
      'Omezovač počtu požadavků počítá požadavky z každé IP adresy po dobu jedné minuty. Poté je neuchovává.',
      'Tento web nepoužívá cookies, analytiku ani skripty třetích stran. Písma jsou na našem vlastním serveru.',
      'Endpoint i tento web provozuje Cloudflare. Cloudflare zpracovává požadavky jako náš poskytovatel hostingu podle zásad ochrany soukromí Cloudflare.',
      'Statistické úřady dostávají požadavky na data, které server posílá jejich API. Tyto požadavky neobsahují vaši IP adresu.',
      'Poskytovatel vašeho AI asistenta, například Anthropic nebo OpenAI, vidí vaši konverzaci podle svých vlastních podmínek.'
    ],
    questions: 'Máte otázky? Založte issue na GitHubu.'
  },
  licences: {
    title: 'Licence dat',
    intro:
      'Kód StatsMCP je pod licencí MIT. Data patří jednotlivým statistickým úřadům a platí pro ně jejich podmínky.',
    attribution:
      'Pokud z dat vypočítáte nová čísla, uveďte to, například: „Zdroj: SURS / Výpočet: <vaše jméno>“.'
  },
  notFound: {
    title: 'Stránka nenalezena',
    text: 'Tato stránka neexistuje.',
    home: 'Přejít na úvodní stránku'
  }
};
