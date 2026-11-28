import type { UiStrings } from '@/i18n/ui';

export const pl: UiStrings = {
  seo: {
    home: {
      title: 'Oficjalne statystyki dla asystentów AI przez MCP — StatsMCP',
      description:
        'Połącz Claude, ChatGPT i Cursor z krajowymi urzędami statystycznymi i Eurostatem jednym bezpłatnym serwerem MCP tylko do odczytu. Zawsze z podaniem źródła.'
    },
    privacy: {
      title: 'Prywatność: bez logów, plików cookie i kont — StatsMCP',
      description:
        'StatsMCP niczego nie zapisuje: bez logów żądań, plików cookie i analityki. Sprawdź, co punkt końcowy i ta strona robią z twoimi danymi.'
    },
    countries: {
      title: 'Punkty końcowe MCP urzędów statystycznych — StatsMCP',
      description:
        'Punkt końcowy MCP, języki danych, liczba tabel i licencja każdego urzędu statystycznego w StatsMCP. Połącz się ze wszystkimi urzędami albo z jednym.'
    },
    licences: {
      title: 'Licencje na dane urzędów statystycznych — StatsMCP',
      description:
        'Licencja na dane i zasady podawania źródła dla każdego urzędu statystycznego w StatsMCP, z linkami do oficjalnych warunków ponownego wykorzystania.'
    },
    notFound: {
      title: 'Nie znaleziono strony — StatsMCP',
      description: 'Ta strona nie istnieje w serwisie StatsMCP.'
    },
    countryLive: {
      title: '{country}: oficjalne statystyki dla AI — StatsMCP',
      description:
        '{country}: oficjalne statystyki w Claude, ChatGPT i Cursor. Dane: {database} ({office}). Bezpłatny serwer MCP z podaniem źródeł.'
    },
    countryPlanned: {
      title: '{country}: oficjalne statystyki dla AI — StatsMCP',
      description:
        '{country}: oficjalne statystyki dla Claude, ChatGPT i innych asystentów AI wkrótce w StatsMCP. Śledź plan rozwoju na GitHubie.'
    },
    countryCard: '{country}: statystyki dla asystentów AI',
    figureNumber: 'Rys. 1'
  },
  nav: {
    tagline: 'Niezależny · Open source',
    howItWorks: 'Jak to działa',
    connect: 'Połącz',
    countries: 'Kraje',
    faq: 'FAQ',
    language: 'Język',
    github: 'Daj gwiazdkę na GitHubie',
    menu: 'Menu'
  },
  hero: {
    eyebrow: 'Bezpłatny i open source',
    addToClaude: 'Dodaj do Claude',
    addToChatgpt: 'Dodaj do ChatGPT',
    allEndpointLabel: 'Jeden punkt końcowy dla wszystkich krajów',
    otherAssistants: 'Inni asystenci',
    oneCountry:
      'Potrzebujesz tylko jednego kraju? Każdy urząd ma też własny punkt końcowy.',
    endpointLabel: 'Punkt końcowy',
    countryTabs: 'Kraj',
    status: {
      live: 'Działa',
      planned: 'W planach',
      limited: 'Tylko wyszukiwanie'
    },
    limitedNote:
      'Wyszukiwanie tabel działa. Urząd blokuje obecnie żądania danych z naszego serwera. Pakiet npm działa w pełni.',
    privacy: 'Bez logów · Bez rejestracji · Bez plików cookie'
  },
  copy: { copy: 'Kopiuj', copied: 'Skopiowano' },
  home: {
    title: 'Jedno połączenie z {offices} urzędami statystycznymi.',
    lead: 'Dodaj jeden serwer MCP do swojego asystenta AI. Pytaj o dane dowolnego z {offices} urzędów, od Słowenii po Australię. Asystent przeszukuje {tables} oficjalnych tabel i podaje źródło.',
    compareQuestion: 'Porównaj bezrobocie w Kanadzie i w UE.',
    compareAnswer:
      'Najnowsze dane ({period}): stopa bezrobocia wyniosła {canada} w Kanadzie i {eu} w UE. Obie wartości są wyrównane sezonowo.',
    euShort: 'UE',
    tryTitle: 'Zapytaj na przykład'
  },
  figure: {
    caption: 'Rys. 1 · Przykładowa rozmowa',
    you: 'Ty',
    assistant: 'Claude',
    toolCalls: 'Wywołania narzędzi: {count}',
    sourceLabel: 'Źródło:',
    plannedTitle: '{country}: w planach.',
    plannedText:
      'Serwer {database} jest następny w planie rozwoju. Przykładowe odpowiedzi pojawią się tu po jego uruchomieniu.',
    plannedLink: 'Śledź postępy na GitHubie'
  },
  keyFiguresLabel: 'Najważniejsze liczby',
  keyFigures: [
    { value: '{live}', label: 'liczba działających urzędów statystycznych' },
    { value: '{tables}', label: 'oficjalnych tabel w indeksie wyszukiwania' },
    { value: '0', label: 'logów, kont i kluczy API' },
    { value: '100 %', label: 'wyników zawiera źródło i link do tabeli' }
  ],
  audiences: {
    title: 'Kto korzysta ze StatsMCP',
    items: [
      {
        who: 'Programiści',
        text: 'Dodaj oficjalne dane do swojego agenta jednym adresem URL.',
        prompt: 'Które duńskie gminy rosły najszybciej w 2025 roku?'
      },
      {
        who: 'Dziennikarze',
        text: 'Sprawdź dane i dodaj do artykułu link do tabeli.',
        prompt: 'Czy bezrobocie w Finlandii jest wyższe niż rok temu?'
      },
      {
        who: 'Analitycy',
        text: 'Porównuj kraje bez pobierania arkuszy kalkulacyjnych.',
        prompt: 'Porównaj ceny mieszkań w Norwegii i Irlandii od 2020 roku.'
      },
      {
        who: 'Badacze',
        text: 'Znajdź właściwą tabelę, jej kody i licencję.',
        prompt:
          'W której tabeli znajdę urodzenia na Islandii według wieku matki?'
      }
    ]
  },
  howItWorks: {
    title: 'Jak to działa',
    stepLabel: 'Krok',
    steps: [
      {
        tool: 'search_tables',
        title: 'Wyszukanie tabeli',
        text: 'Asystent przeszukuje tysiące oficjalnych tabel według słów kluczowych.'
      },
      {
        tool: 'get_table_metadata',
        title: 'Odczyt zmiennych',
        text: 'Odczytuje okresy, regiony i miary oraz znajduje ich kody.'
      },
      {
        tool: 'query_table',
        title: 'Pobranie danych',
        text: 'Pobiera dane z czytelnymi etykietami, źródłem i linkiem do tabeli.'
      }
    ]
  },
  connect: {
    title: 'Połącz się w niecałą minutę',
    meta: 'Streamable HTTP · tylko odczyt · bez logowania · 60 żądań/min',
    clientTabs: 'Klient',
    otherClients: 'Inne klienty',
    runLocally: 'Uruchom lokalnie',
    allCountries: 'dowolny kraj',
    oneOfficeLink: 'Połącz tylko z jednym urzędem',
    guideLink: 'Instrukcja krok po kroku'
  },
  countryPage: {
    title: '{country}: oficjalne statystyki w twoim asystencie AI.',
    leadIndexed:
      'Przeszukuj oficjalne tabele (łącznie {tables}). Źródło: {office}. Licencja: {licence}. Bezpłatnie, bez rejestracji.',
    leadOffice:
      'Przeszukuj tabele urzędu. Źródło: {office}. Licencja: {licence}. Bezpłatnie, bez rejestracji.',
    seeAll: 'Wszystkie źródła ({count})',
    popularTables: 'Popularne tabele'
  },
  countries: {
    title: 'Kraje',
    headers: {
      code: 'Kod',
      country: 'Kraj',
      source: 'Oficjalne źródło',
      languages: 'Języki',
      licence: 'Licencja na dane',
      endpoint: 'Punkt końcowy',
      status: 'Status',
      tables: 'Tabele'
    },
    details: 'Szczegóły',
    propose: 'Brakuje twojego kraju?',
    proposeLink: 'Zaproponuj go na GitHubie.',
    tableCount: 'Tabele: {count}',
    officeSearch: 'Wyszukiwarka urzędu',
    compareAll: 'Wszystkie punkty końcowe i zakres danych',
    pageTitle: 'Połącz się ze wszystkimi {offices} urzędami albo z jednym.',
    pageIntro:
      'Jeden punkt końcowy łączy cię ze wszystkimi urzędami. Aby korzystać tylko z jednego urzędu, skopiuj jego punkt końcowy poniżej.',
    tablesNote:
      'Tabele: tabele w naszym indeksie wyszukiwania. Wyszukiwarka urzędu: serwer korzysta z wyszukiwarki samego urzędu.'
  },
  faq: {
    title: 'Pytania',
    items: [
      {
        question: 'Czy to jest bezpłatne?',
        answer:
          'Tak. Hostowane punkty końcowe są bezpłatne, z limitem 60 żądań na minutę. Kod jest udostępniony na licencji MIT.'
      },
      {
        question: 'Czy StatsMCP jest oficjalny?',
        answer:
          'Nie. StatsMCP to niezależny projekt. Nie jest powiązany z żadnym urzędem statystycznym ani przez żaden z nich zatwierdzony. Dane pochodzą bezpośrednio z publicznego API każdego urzędu.'
      },
      {
        question: 'Czy przechowujecie moje pytania?',
        answer:
          'Nie. Nie prowadzimy żadnych logów, a ta strona nie używa plików cookie ani analityki. Asystent wysyła do naszego serwera tylko wyszukiwane słowa i kody tabel. Twój dostawca AI nadal widzi rozmowę. Przeczytaj stronę o prywatności.'
      },
      {
        question: 'Czy mogę połączyć kilka krajów?',
        answer:
          'Tak. Dodaj raz adres https://statsmcp.dev/mcp i pytaj o dowolny kraj. Aby korzystać tylko z jednego urzędu, dodaj jego własny punkt końcowy ze strony „Kraje”.',
        link: 'countries/'
      },
      {
        question: 'Czy mogę uruchomić serwer na własnym komputerze?',
        answer:
          'Tak. Serwery są dostępne w npm. W sekcji „Połącz” otwórz kartę „Uruchom lokalnie”. Wtedy twoje pytania trafiają tylko do urzędu statystycznego.'
      },
      {
        question: 'Jak dodać mój kraj?',
        answer:
          'Utwórz zgłoszenie (issue) na GitHubie. Możemy dodać większość urzędów, które mają publiczne API.'
      }
    ]
  },
  footer: {
    disclaimer:
      'Niezależny projekt. Nie jest powiązany z żadnym urzędem statystycznym ani przez żaden z nich zatwierdzony.',
    product: 'Produkt',
    openSource: 'Open source',
    legal: 'Informacje prawne',
    documentation: 'Dokumentacja',
    licences: 'Licencje na dane według kraju',
    privacy: 'Prywatność',
    security: 'Bezpieczeństwo',
    builtBy: 'Stworzone przez',
    about: 'O projekcie',
    guides: 'Instrukcje konfiguracji',
    terms: 'Warunki korzystania',
    contact: 'Kontakt'
  },
  privacy: {
    title: 'Prywatność',
    intro: 'StatsMCP nie zapisuje twoich żądań.',
    points: [
      'Hostowany punkt końcowy nie zapisuje żadnych logów. Nie przechowujemy twoich pytań, wywołań narzędzi ani wyników.',
      'Mechanizm limitu zlicza żądania z każdego adresu IP przez jedną minutę, a potem ich nie przechowuje.',
      'Ta strona nie używa plików cookie, analityki ani skryptów stron trzecich. Czcionki wczytujemy z własnego serwera.',
      'Punkt końcowy i tę stronę obsługuje Cloudflare. Jako nasz dostawca hostingu Cloudflare przetwarza żądania zgodnie ze swoją polityką prywatności.',
      'Urzędy statystyczne otrzymują żądania danych, które serwer wysyła do ich API. Te żądania nie zawierają twojego adresu IP.',
      'Dostawca twojego asystenta AI, na przykład Anthropic lub OpenAI, widzi twoją rozmowę zgodnie z własnymi warunkami.'
    ],
    questions: 'Pytania: utwórz zgłoszenie (issue) na GitHubie.'
  },
  licences: {
    title: 'Licencje na dane',
    intro:
      'Kod StatsMCP jest udostępniony na licencji MIT. Dane należą do poszczególnych urzędów statystycznych i podlegają ich warunkom.',
    attribution:
      'Jeśli obliczasz nowe wartości na podstawie danych, zaznacz to, na przykład: „Źródło: SURS / Obliczenia: <twoje imię>”.'
  },
  notFound: {
    title: 'Nie znaleziono strony',
    text: 'Ta strona nie istnieje.',
    home: 'Przejdź do strony głównej'
  }
};
