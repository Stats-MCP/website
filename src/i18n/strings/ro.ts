import type { UiStrings } from '@/i18n/ui';

export const ro: UiStrings = {
  seo: {
    home: {
      title: 'Statistici oficiale pentru asistenți AI, prin MCP — StatsMCP',
      description:
        'Conectați Claude, ChatGPT și Cursor la institutele de statistică și la Eurostat cu un singur server MCP gratuit (doar citire). Fiecare răspuns citează sursa.'
    },
    privacy: {
      title: 'Fără jurnale, fără cookie-uri, fără cont — StatsMCP',
      description:
        'StatsMCP nu înregistrează nimic: fără jurnale de cereri, fără cookie-uri, fără analiză de trafic. Aflați ce fac endpointul și acest site cu datele dvs.'
    },
    countries: {
      title: 'Endpointul MCP al fiecărui institut de statistică — StatsMCP',
      description:
        'Endpointul MCP, limbile datelor, numărul de tabele și licența fiecărui institut de statistică din StatsMCP. Copiați un endpoint sau conectați-le pe toate.'
    },
    licences: {
      title: 'Licențele datelor statistice oficiale — StatsMCP',
      description:
        'Licența datelor și regulile de atribuire ale fiecărui institut de statistică din StatsMCP, cu linkuri către condițiile oficiale de reutilizare din fiecare țară.'
    },
    notFound: {
      title: 'Pagina nu a fost găsită — StatsMCP',
      description: 'Această pagină nu există pe StatsMCP.'
    },
    countryLive: {
      title: '{country}: statistici oficiale prin MCP — StatsMCP',
      description:
        'Statisticile oficiale din {country} în Claude, ChatGPT sau Cursor. Date din {database} ({office}). Endpoint MCP gratuit, cu surse.'
    },
    countryPlanned: {
      title: '{country}: statistici oficiale prin MCP — StatsMCP',
      description:
        'Statisticile oficiale din {country} pentru Claude, ChatGPT și alți asistenți AI vin în curând pe StatsMCP. Urmăriți foaia de parcurs pe GitHub.'
    },
    countryCard: '{country}: statistici pentru asistenți AI',
    figureNumber: 'Figura 1'
  },
  nav: {
    tagline: 'Independent · Open source',
    howItWorks: 'Cum funcționează',
    connect: 'Conectare',
    countries: 'Țări',
    faq: 'Întrebări frecvente',
    language: 'Limbă',
    github: 'Dați o stea pe GitHub',
    menu: 'Meniu'
  },
  hero: {
    eyebrow: 'Gratuit și open source',
    addToClaude: 'Adăugați în Claude',
    addToChatgpt: 'Adăugați în ChatGPT',
    allEndpointLabel: 'Un singur endpoint pentru toate țările',
    otherAssistants: 'Alți asistenți',
    oneCountry:
      'Aveți nevoie de o singură țară? Fiecare institut are și propriul endpoint.',
    endpointLabel: 'Endpoint',
    countryTabs: 'Țară',
    status: {
      live: 'Activ',
      planned: 'Planificat',
      limited: 'Doar căutare'
    },
    limitedNote:
      'Căutarea în tabele funcționează. Momentan, institutul blochează cererile de date de la serverul nostru. Pachetul npm funcționează complet.',
    privacy: 'Fără jurnale · Fără cont · Fără cookie-uri'
  },
  copy: { copy: 'Copiați', copied: 'Copiat' },
  home: {
    title: '{offices} de institute de statistică, o singură conexiune.',
    lead: 'Adăugați un singur server MCP în asistentul AI. Întrebați despre oricare dintre cele {offices} de institute, din Slovenia până în Australia. Asistentul caută în {tables} de tabele oficiale și citează sursa.',
    compareQuestion: 'Compară șomajul din Canada și din UE.',
    compareAnswer:
      'În {period}, rata șomajului a fost de {canada} în Canada și de {eu} în UE. Ambele rate sunt ajustate sezonier.',
    euShort: 'UE',
    tryTitle: 'Încercați să întrebați'
  },
  figure: {
    caption: 'Figura 1 · Exemplu de conversație',
    you: 'Dumneavoastră',
    assistant: 'Claude',
    toolCalls: '{count} apeluri de instrumente',
    sourceLabel: 'Sursa:',
    plannedTitle: '{country}: în pregătire.',
    plannedText:
      'Serverul {database} este următorul în foaia de parcurs. Exemplele de răspunsuri vor apărea aici după lansare.',
    plannedLink: 'Urmăriți progresul pe GitHub'
  },
  keyFiguresLabel: 'Cifre-cheie',
  keyFigures: [
    { value: '{live}', label: 'institute de statistică active' },
    { value: '{tables}', label: 'tabele oficiale în indexul de căutare' },
    { value: '0', label: 'jurnale, conturi sau chei API' },
    {
      value: '100 %',
      label: 'dintre rezultate numesc sursa și au link către tabel'
    }
  ],
  audiences: {
    title: 'Cine folosește StatsMCP',
    items: [
      {
        who: 'Dezvoltatori',
        text: 'Adăugați date oficiale în agentul dvs. cu un singur URL.',
        prompt: 'Care comune daneze au crescut cel mai mult în 2025?'
      },
      {
        who: 'Jurnaliști',
        text: 'Verificați o cifră și obțineți linkul către tabel pentru articolul dvs.',
        prompt: 'Este șomajul din Finlanda mai mare decât acum un an?'
      },
      {
        who: 'Analiști',
        text: 'Comparați țări fără să descărcați foi de calcul.',
        prompt:
          'Compară prețurile locuințelor din Norvegia și Irlanda din 2020 încoace.'
      },
      {
        who: 'Cercetători',
        text: 'Găsiți tabelul potrivit, codurile și licența lui.',
        prompt: 'Ce tabel conține nașterile după vârsta mamei în Islanda?'
      }
    ]
  },
  howItWorks: {
    title: 'Cum funcționează',
    stepLabel: 'Pasul',
    steps: [
      {
        tool: 'search_tables',
        title: 'Găsește tabelul',
        text: 'Asistentul caută după cuvinte-cheie în mii de tabele oficiale.'
      },
      {
        tool: 'get_table_metadata',
        title: 'Citește variabilele',
        text: 'Citește perioadele, regiunile și indicatorii și găsește codurile.'
      },
      {
        tool: 'query_table',
        title: 'Obține cifrele',
        text: 'Obține datele cu etichete ușor de citit, sursa și un link către tabel.'
      }
    ]
  },
  connect: {
    title: 'Conectare în mai puțin de un minut',
    meta: 'Streamable HTTP · doar citire · fără autentificare · 60 de cereri/min',
    clientTabs: 'Client',
    otherClients: 'Alți clienți',
    runLocally: 'Rulare locală',
    allCountries: 'orice țară',
    oneOfficeLink: 'Conectați-vă la un singur institut',
    guideLink: 'Ghid pas cu pas'
  },
  countryPage: {
    title: '{country}: statistici oficiale în asistentul dumneavoastră AI.',
    leadIndexed:
      'Căutați în tabelele de la {office}. Tabele indexate: {tables}. Licența datelor: {licence}. Gratuit, fără cont.',
    leadOffice:
      'Căutați în tabelele de la {office}. Licența datelor: {licence}. Gratuit, fără cont.',
    seeAll: 'Vedeți toate sursele ({count})',
    popularTables: 'Tabele populare'
  },
  countries: {
    title: 'Țări',
    headers: {
      code: 'Cod',
      country: 'Țară',
      source: 'Sursă oficială',
      languages: 'Limbi',
      licence: 'Licența datelor',
      endpoint: 'Endpoint',
      status: 'Stare',
      tables: 'Tabele'
    },
    details: 'Detalii',
    propose: 'Lipsește țara dvs.?',
    proposeLink: 'Propuneți-o pe GitHub.',
    tableCount: 'Tabele: {count}',
    officeSearch: 'Căutare la sursă',
    compareAll: 'Toate endpointurile și acoperirea lor',
    pageTitle:
      '{offices} de institute. Conectați-vă la toate sau doar la unul.',
    pageIntro:
      'Un singur endpoint vă conectează la toate institutele. Pentru a folosi doar unul, copiați endpointul lui de mai jos.',
    tablesNote:
      'Tabele: tabelele din indexul nostru de căutare. Căutare la sursă: serverul folosește motorul de căutare al institutului.'
  },
  faq: {
    title: 'Întrebări',
    items: [
      {
        question: 'Este gratuit?',
        answer:
          'Da. Endpointurile găzduite sunt gratuite, cu o limită de 60 de cereri pe minut. Codul este disponibil sub licența MIT.'
      },
      {
        question: 'Este StatsMCP oficial?',
        answer:
          'Nu. StatsMCP este independent și nu este afiliat cu niciun institut de statistică și nici susținut de vreunul. Datele vin direct din API-ul public al fiecărui institut.'
      },
      {
        question: 'Îmi stocați întrebările?',
        answer:
          'Nu. Nu păstrăm jurnale, iar acest site nu folosește cookie-uri sau instrumente de analiză. Asistentul trimite serverului nostru doar cuvinte de căutare și coduri de tabele. Furnizorul dvs. de AI vede în continuare conversația. Citiți pagina de confidențialitate.'
      },
      {
        question: 'Pot conecta mai multe țări?',
        answer:
          'Da. Conectați o singură dată https://statsmcp.dev/mcp și întrebați despre orice țară. Pentru a folosi un singur institut, conectați endpointul lui de pe pagina Țări.',
        link: 'countries/'
      },
      {
        question: 'Îl pot rula pe propriul calculator?',
        answer:
          'Da. Serverele sunt pe npm. Deschideți fila Rulare locală din secțiunea Conectare. Astfel, întrebările dvs. ajung doar la institutul de statistică.'
      },
      {
        question: 'Cum poate fi adăugată țara mea?',
        answer:
          'Deschideți un issue pe GitHub. Putem adăuga majoritatea institutelor care au un API public.'
      }
    ]
  },
  footer: {
    disclaimer:
      'Nu este afiliat cu niciun institut de statistică și nici susținut de vreunul.',
    product: 'Produs',
    openSource: 'Open source',
    legal: 'Informații legale',
    documentation: 'Documentație',
    licences: 'Licențele datelor pe țări',
    privacy: 'Confidențialitate',
    security: 'Securitate',
    builtBy: 'Creat de',
    about: 'Despre',
    guides: 'Ghiduri de configurare',
    terms: 'Condiții de utilizare',
    contact: 'Contact'
  },
  privacy: {
    title: 'Confidențialitate',
    intro: 'StatsMCP nu vă înregistrează cererile.',
    points: [
      'Endpointul găzduit nu scrie jurnale. Nu stocăm întrebările dvs., apelurile de instrumente sau rezultatele.',
      'Limitatorul de cereri numără cererile fiecărei adrese IP timp de un minut. După aceea, nu le mai păstrează.',
      'Acest site nu folosește cookie-uri, instrumente de analiză sau scripturi terțe. Fonturile sunt pe propriul nostru server.',
      'Cloudflare rulează endpointul și acest site. Cloudflare procesează cererile ca furnizor de găzduire, conform politicii de confidențialitate Cloudflare.',
      'Institutele de statistică primesc cererile de date pe care serverul le trimite către API-urile lor. Aceste cereri nu conțin adresa dvs. IP.',
      'Furnizorul asistentului dvs. AI, de exemplu Anthropic sau OpenAI, vede conversația conform propriilor sale condiții.'
    ],
    questions: 'Întrebări: deschideți un issue pe GitHub.'
  },
  licences: {
    title: 'Licențele datelor',
    intro:
      'Codul StatsMCP este disponibil sub licența MIT. Datele aparțin fiecărui institut de statistică și se aplică condițiile acestuia.',
    attribution:
      'Dacă calculați cifre noi din date, menționați acest lucru, de exemplu: „Sursa: SURS / Calcule: <numele dvs.>”.'
  },
  notFound: {
    title: 'Pagina nu a fost găsită',
    text: 'Această pagină nu există.',
    home: 'Mergeți la pagina principală'
  }
};
