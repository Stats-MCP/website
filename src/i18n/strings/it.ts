import type { UiStrings } from '@/i18n/ui';

export const it: UiStrings = {
  seo: {
    home: {
      title: 'Server MCP di statistiche ufficiali per l’IA — StatsMCP',
      description:
        'Collega Claude, ChatGPT e Cursor agli istituti nazionali di statistica e a Eurostat con un unico server MCP gratuito, in sola lettura. Fonte sempre citata.'
    },
    privacy: {
      title: 'Privacy: niente log, cookie o registrazione — StatsMCP',
      description:
        'StatsMCP non registra nulla: niente log delle richieste, niente cookie, niente analytics. Scopri cosa fanno l’endpoint e questo sito con i tuoi dati.'
    },
    countries: {
      title: 'Endpoint MCP degli istituti di statistica — StatsMCP',
      description:
        'Endpoint MCP, lingue dei dati, numero di tabelle e licenza di ogni istituto di statistica in StatsMCP. Copia un endpoint o collegali tutti in una volta.'
    },
    licences: {
      title: 'Licenze dei dati delle statistiche ufficiali — StatsMCP',
      description:
        'Licenza dei dati e regole di citazione di ogni istituto di statistica in StatsMCP, con i link alle condizioni ufficiali di riutilizzo di ciascun paese.'
    },
    notFound: {
      title: 'Pagina non trovata — StatsMCP',
      description: 'Questa pagina non esiste su StatsMCP.'
    },
    countryLive: {
      title: '{country}: statistiche ufficiali per l’IA — StatsMCP',
      description:
        '{country}: statistiche ufficiali in Claude, ChatGPT e Cursor. Dati: {database} ({office}). Server MCP gratuito con le fonti citate.'
    },
    countryPlanned: {
      title: '{country}: statistiche ufficiali per l’IA — StatsMCP',
      description:
        '{country}: le statistiche ufficiali per Claude, ChatGPT e altri assistenti IA arrivano presto su StatsMCP. Segui la roadmap su GitHub.'
    },
    countryCard: '{country}: statistiche per gli assistenti IA',
    figureNumber: 'Figura 1'
  },
  nav: {
    tagline: 'Indipendente · Open source',
    howItWorks: 'Come funziona',
    connect: 'Collega',
    countries: 'Paesi',
    faq: 'FAQ',
    language: 'Lingua',
    github: 'Lascia una stella su GitHub',
    menu: 'Menu'
  },
  hero: {
    eyebrow: 'Gratuito e open source',
    addToClaude: 'Aggiungi a Claude',
    addToChatgpt: 'Aggiungi a ChatGPT',
    allEndpointLabel: 'Un solo endpoint per tutti i paesi',
    otherAssistants: 'Altri assistenti',
    oneCountry:
      'Ti serve un solo paese? Ogni istituto ha anche il suo endpoint.',
    endpointLabel: 'Endpoint',
    countryTabs: 'Paese',
    status: {
      live: 'Attivo',
      planned: 'In arrivo',
      limited: 'Solo ricerca'
    },
    limitedNote:
      'La ricerca delle tabelle funziona. Al momento l’istituto blocca le richieste di dati dal nostro server. Il pacchetto npm funziona senza limitazioni.',
    privacy: 'Niente log · Niente registrazione · Niente cookie'
  },
  copy: { copy: 'Copia', copied: 'Copiato' },
  home: {
    title: '{offices} istituti di statistica, un solo collegamento.',
    lead: 'Aggiungi un server MCP al tuo assistente IA. Chiedi i dati di uno qualsiasi dei {offices} istituti, dalla Slovenia all’Australia. L’assistente cerca tra {tables} tabelle ufficiali e cita la fonte.',
    compareQuestion: 'Confronta la disoccupazione in Canada e nell’UE.',
    compareAnswer:
      'Dati più recenti ({period}): il tasso di disoccupazione era del {canada} in Canada e del {eu} nell’UE. Entrambi i tassi sono destagionalizzati.',
    euShort: 'UE',
    tryTitle: 'Prova a chiedere'
  },
  figure: {
    caption: 'Figura 1 · Esempio di conversazione',
    you: 'Tu',
    assistant: 'Claude',
    toolCalls: 'Chiamate agli strumenti: {count}',
    sourceLabel: 'Fonte:',
    plannedTitle: '{country}: in arrivo.',
    plannedText:
      'Il server {database} è il prossimo nella roadmap. Le risposte di esempio compariranno qui quando sarà attivo.',
    plannedLink: 'Segui i progressi su GitHub'
  },
  keyFiguresLabel: 'Dati principali',
  keyFigures: [
    { value: '{live}', label: 'istituti di statistica attivi' },
    { value: '{tables}', label: 'tabelle ufficiali nell’indice di ricerca' },
    { value: '0', label: 'log, account o chiavi API' },
    {
      value: '100%',
      label: 'dei risultati citano la fonte e rimandano alla tabella'
    }
  ],
  audiences: {
    title: 'Chi usa StatsMCP',
    items: [
      {
        who: 'Sviluppatori',
        text: 'Aggiungi dati ufficiali al tuo agente con un solo URL.',
        prompt: 'Quali comuni danesi sono cresciuti di più nel 2025?'
      },
      {
        who: 'Giornalisti',
        text: 'Verifica un dato e ottieni il link alla tabella per il tuo articolo.',
        prompt: 'La disoccupazione in Finlandia è più alta di un anno fa?'
      },
      {
        who: 'Analisti',
        text: 'Confronta i paesi senza scaricare fogli di calcolo.',
        prompt:
          'Confronta i prezzi delle case in Norvegia e in Irlanda dal 2020.'
      },
      {
        who: 'Ricercatori',
        text: 'Trova la tabella giusta, i suoi codici e la sua licenza.',
        prompt:
          'Quale tabella riporta le nascite in Islanda per età della madre?'
      }
    ]
  },
  howItWorks: {
    title: 'Come funziona',
    stepLabel: 'Passo',
    steps: [
      {
        tool: 'search_tables',
        title: 'Ricerca della tabella',
        text: 'L’assistente cerca per parole chiave tra migliaia di tabelle ufficiali.'
      },
      {
        tool: 'get_table_metadata',
        title: 'Lettura delle variabili',
        text: 'Legge periodi, aree geografiche e misure, e ne individua i codici.'
      },
      {
        tool: 'query_table',
        title: 'Recupero dei dati',
        text: 'Recupera i dati con etichette leggibili, la fonte e il link alla tabella.'
      }
    ]
  },
  connect: {
    title: 'Collegati in meno di un minuto',
    meta: 'Streamable HTTP · sola lettura · senza login · 60 richieste/min',
    clientTabs: 'Client',
    otherClients: 'Altri client',
    runLocally: 'Esegui in locale',
    allCountries: 'qualsiasi paese',
    oneOfficeLink: 'Collegati a un solo istituto',
    guideLink: 'Guida passo passo'
  },
  countryPage: {
    title: '{country}: statistiche ufficiali nel tuo assistente IA.',
    leadIndexed:
      'Cerca tra {tables} tabelle ufficiali. Fonte: {office}. Licenza: {licence}. Gratuito, senza registrazione.',
    leadOffice:
      'Cerca tra le tabelle dell’istituto. Fonte: {office}. Licenza: {licence}. Gratuito, senza registrazione.',
    seeAll: 'Vedi tutte le fonti ({count})',
    popularTables: 'Tabelle più consultate'
  },
  countries: {
    title: 'Paesi',
    headers: {
      code: 'Codice',
      country: 'Paese',
      source: 'Fonte ufficiale',
      languages: 'Lingue',
      licence: 'Licenza dei dati',
      endpoint: 'Endpoint',
      status: 'Stato',
      tables: 'Tabelle'
    },
    details: 'Dettagli',
    propose: 'Manca il tuo paese?',
    proposeLink: 'Proponilo su GitHub.',
    tableCount: 'Tabelle: {count}',
    officeSearch: 'Ricerca dell’istituto',
    compareAll: 'Tutti gli endpoint e la copertura dei dati',
    pageTitle: '{offices} istituti. Collegali tutti o solo uno.',
    pageIntro:
      'Un solo endpoint ti collega a tutti gli istituti. Per usarne solo uno, copia qui sotto il suo endpoint.',
    tablesNote:
      'Tabelle: le tabelle nel nostro indice di ricerca. Ricerca dell’istituto: il server usa il motore di ricerca dell’istituto stesso.'
  },
  faq: {
    title: 'Domande frequenti',
    items: [
      {
        question: 'È gratuito?',
        answer:
          'Sì. Gli endpoint ospitati sono gratuiti, con un limite di 60 richieste al minuto. Il codice è rilasciato con licenza MIT.'
      },
      {
        question: 'StatsMCP è un servizio ufficiale?',
        answer:
          'No. StatsMCP è un progetto indipendente: non è affiliato ad alcun istituto di statistica né da questi approvato. I dati provengono direttamente dall’API pubblica di ciascun istituto.'
      },
      {
        question: 'Conservate le mie domande?',
        answer:
          'No. Non teniamo alcun log e questo sito non usa cookie né analytics. L’assistente invia al nostro server solo le parole di ricerca e i codici delle tabelle. Il tuo fornitore di IA vede comunque la conversazione. Leggi la pagina sulla privacy.'
      },
      {
        question: 'Posso collegare più paesi?',
        answer:
          'Sì. Aggiungi una sola volta https://statsmcp.dev/mcp e chiedi di qualsiasi paese. Per usare un solo istituto, aggiungi il suo endpoint dalla pagina «Paesi».',
        link: 'countries/'
      },
      {
        question: 'Posso eseguirlo sul mio computer?',
        answer:
          'Sì. I server sono disponibili su npm. Nella sezione «Collega» apri la scheda «Esegui in locale». Così le tue domande arrivano solo all’istituto di statistica.'
      },
      {
        question: 'Come posso far aggiungere il mio paese?',
        answer:
          'Apri una issue su GitHub. Possiamo aggiungere la maggior parte degli istituti che hanno un’API pubblica.'
      }
    ]
  },
  footer: {
    disclaimer:
      'Progetto indipendente, senza affiliazioni né approvazioni da parte degli istituti di statistica.',
    product: 'Prodotto',
    openSource: 'Open source',
    legal: 'Note legali',
    documentation: 'Documentazione',
    licences: 'Licenze dei dati per paese',
    privacy: 'Privacy',
    security: 'Sicurezza',
    builtBy: 'Realizzato da',
    about: 'Chi siamo',
    guides: 'Guide alla configurazione',
    terms: 'Termini di servizio',
    contact: 'Contatti'
  },
  privacy: {
    title: 'Privacy',
    intro: 'StatsMCP non registra le tue richieste.',
    points: [
      'L’endpoint ospitato non scrive alcun log. Non conserviamo le tue domande, le chiamate agli strumenti né i risultati.',
      'Il limitatore di frequenza conta per un minuto le richieste di ogni indirizzo IP, poi le elimina.',
      'Questo sito non usa cookie, analytics né script di terze parti. I font sono ospitati sul nostro server.',
      'L’endpoint e questo sito sono ospitati da Cloudflare. In qualità di nostro fornitore di hosting, Cloudflare tratta le richieste secondo la propria informativa sulla privacy.',
      'Gli istituti di statistica ricevono le richieste di dati che il server invia alle loro API. Queste richieste non contengono il tuo indirizzo IP.',
      'Il fornitore del tuo assistente IA, ad esempio Anthropic o OpenAI, vede la tua conversazione secondo i propri termini.'
    ],
    questions: 'Domande? Apri una issue su GitHub.'
  },
  licences: {
    title: 'Licenze dei dati',
    intro:
      'Il codice di StatsMCP è rilasciato con licenza MIT. I dati appartengono ai singoli istituti di statistica e sono soggetti alle loro condizioni.',
    attribution:
      'Se calcoli nuovi valori a partire dai dati, indicalo, ad esempio: «Fonte: SURS / Elaborazione: <il tuo nome>».'
  },
  notFound: {
    title: 'Pagina non trovata',
    text: 'Questa pagina non esiste.',
    home: 'Vai alla home page'
  }
};
