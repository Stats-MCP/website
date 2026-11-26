import type { UiStrings } from '@/i18n/ui';

export const pt: UiStrings = {
  seo: {
    home: {
      title: 'Servidor MCP de estatísticas oficiais para IA — StatsMCP',
      description:
        'Ligue o Claude, o ChatGPT e o Cursor aos institutos de estatística e ao Eurostat com um servidor MCP gratuito e só de leitura. Cada resposta cita a fonte.'
    },
    privacy: {
      title: 'Privacidade: sem registos, sem cookies — StatsMCP',
      description:
        'O StatsMCP não regista nada: sem registos de pedidos, sem cookies, sem ferramentas de análise. Saiba o que o endpoint e este site fazem com os seus dados.'
    },
    countries: {
      title: 'Endpoints MCP por instituto de estatística — StatsMCP',
      description:
        'O endpoint MCP, as línguas dos dados, o número de tabelas e a licença de cada instituto de estatística no StatsMCP. Copie um endpoint ou ligue todos de uma vez.'
    },
    licences: {
      title: 'Licenças de dados das estatísticas oficiais — StatsMCP',
      description:
        'A licença de dados e as regras de atribuição de cada instituto de estatística no StatsMCP, com ligações para os termos oficiais de reutilização de cada país.'
    },
    notFound: {
      title: 'Página não encontrada — StatsMCP',
      description: 'Esta página não existe no StatsMCP.'
    },
    countryLive: {
      title: '{country}: estatísticas oficiais via MCP — StatsMCP',
      description:
        '{country}: pergunte ao Claude, ao ChatGPT ou ao Cursor sobre estatísticas oficiais. Fonte: {database} ({office}). Endpoint MCP grátis.'
    },
    countryPlanned: {
      title: '{country}: estatísticas oficiais via MCP — StatsMCP',
      description:
        '{country}: as estatísticas oficiais para o Claude, o ChatGPT e outros assistentes de IA chegam em breve ao StatsMCP. Acompanhe o progresso no GitHub.'
    },
    countryCard: '{country}: estatísticas para assistentes de IA',
    figureNumber: 'Figura 1'
  },
  nav: {
    tagline: 'Independente · Código aberto',
    howItWorks: 'Como funciona',
    connect: 'Ligar',
    countries: 'Países',
    faq: 'FAQ',
    language: 'Idioma',
    github: 'Dar uma estrela no GitHub',
    menu: 'Menu'
  },
  hero: {
    eyebrow: 'Gratuito e de código aberto',
    addToClaude: 'Adicionar ao Claude',
    addToChatgpt: 'Adicionar ao ChatGPT',
    allEndpointLabel: 'Um só endpoint para todos os países',
    otherAssistants: 'Outros assistentes',
    oneCountry:
      'Só precisa de um país? Cada instituto tem também o seu próprio endpoint.',
    endpointLabel: 'Endpoint',
    countryTabs: 'País',
    status: { live: 'Ativo', planned: 'Previsto', limited: 'Só pesquisa' },
    limitedNote:
      'A pesquisa de tabelas funciona. De momento, o instituto bloqueia os pedidos de dados vindos do nosso alojamento. O pacote npm funciona sem limitações.',
    privacy: 'Sem registos · Sem inscrição · Sem cookies'
  },
  copy: { copy: 'Copiar', copied: 'Copiado' },
  home: {
    title: '{offices} institutos de estatística, uma só ligação.',
    lead: 'Adicione um servidor MCP ao seu assistente de IA. Pergunte sobre qualquer um dos {offices} institutos, da Eslovénia à Austrália. O seu assistente pesquisa {tables} tabelas oficiais e cita a fonte.',
    compareQuestion: 'Compara o desemprego no Canadá e na UE.',
    compareAnswer:
      'Em {period}, a taxa de desemprego era de {canada} no Canadá e de {eu} na UE. As duas taxas têm ajustamento sazonal.',
    euShort: 'UE',
    tryTitle: 'Experimente perguntar'
  },
  figure: {
    caption: 'Figura 1 · Exemplo de conversa',
    you: 'Você',
    assistant: 'Claude',
    toolCalls: '{count} chamadas de ferramentas',
    sourceLabel: 'Fonte:',
    plannedTitle: '{country}: em preparação.',
    plannedText:
      'O servidor {database} é o próximo passo do plano. Os exemplos de respostas aparecem aqui quando entrar em funcionamento.',
    plannedLink: 'Acompanhe o progresso no GitHub'
  },
  keyFiguresLabel: 'Números-chave',
  keyFigures: [
    { value: '{live}', label: 'institutos de estatística ativos' },
    { value: '{tables}', label: 'tabelas oficiais no índice de pesquisa' },
    { value: '0', label: 'registos, contas ou chaves de API' },
    {
      value: '100%',
      label: 'dos resultados indicam a fonte e a ligação para a tabela'
    }
  ],
  audiences: {
    title: 'Quem usa o StatsMCP',
    items: [
      {
        who: 'Programadores',
        text: 'Adicione dados oficiais ao seu agente com um só URL.',
        prompt: 'Que municípios dinamarqueses cresceram mais em 2025?'
      },
      {
        who: 'Jornalistas',
        text: 'Confirme um número e obtenha a ligação da tabela para o seu artigo.',
        prompt: 'O desemprego na Finlândia está mais alto do que há um ano?'
      },
      {
        who: 'Analistas',
        text: 'Compare países sem descarregar folhas de cálculo.',
        prompt:
          'Compara os preços da habitação na Noruega e na Irlanda desde 2020.'
      },
      {
        who: 'Investigadores',
        text: 'Encontre a tabela certa, os seus códigos e a sua licença.',
        prompt: 'Que tabela tem os nascimentos por idade da mãe na Islândia?'
      }
    ]
  },
  howItWorks: {
    title: 'Como funciona',
    stepLabel: 'Passo',
    steps: [
      {
        tool: 'search_tables',
        title: 'Encontrar a tabela',
        text: 'O assistente pesquisa milhares de tabelas oficiais por palavra-chave.'
      },
      {
        tool: 'get_table_metadata',
        title: 'Ler as variáveis',
        text: 'Lê os períodos, as regiões e as medidas, e encontra os códigos.'
      },
      {
        tool: 'query_table',
        title: 'Obter os números',
        text: 'Obtém os dados com rótulos legíveis, a fonte e uma ligação para a tabela.'
      }
    ]
  },
  connect: {
    title: 'Ligue-se em menos de um minuto',
    meta: 'Streamable HTTP · só de leitura · sem início de sessão · 60 pedidos/min',
    clientTabs: 'Cliente',
    otherClients: 'Outros clientes',
    runLocally: 'Executar localmente',
    allCountries: 'qualquer país',
    oneOfficeLink: 'Ligar a um só instituto',
    guideLink: 'Guia passo a passo'
  },
  countryPage: {
    title: '{country}: estatísticas oficiais no seu assistente de IA.',
    leadIndexed:
      'Pesquise {tables} tabelas. Fonte: {office}. Licença dos dados: {licence}. Gratuito, sem inscrição.',
    leadOffice:
      'Pesquise as tabelas do instituto. Fonte: {office}. Licença dos dados: {licence}. Gratuito, sem inscrição.',
    seeAll: 'Ver as {count} fontes',
    popularTables: 'Tabelas populares'
  },
  countries: {
    title: 'Países',
    headers: {
      code: 'Código',
      country: 'País',
      source: 'Fonte oficial',
      languages: 'Línguas',
      licence: 'Licença dos dados',
      endpoint: 'Endpoint',
      status: 'Estado',
      tables: 'Tabelas'
    },
    details: 'Detalhes',
    propose: 'O seu país não está na lista?',
    proposeLink: 'Proponha-o no GitHub.',
    tableCount: '{count} tabelas',
    officeSearch: 'Pesquisa do instituto',
    compareAll: 'Todos os endpoints e a cobertura',
    pageTitle: '{offices} institutos. Ligue-se a todos ou só a um.',
    pageIntro:
      'Um só endpoint liga-o a todos os institutos. Para usar só um instituto, copie o respetivo endpoint abaixo.',
    tablesNote:
      'Tabelas: tabelas no nosso índice de pesquisa. Pesquisa do instituto: o servidor usa a pesquisa do próprio instituto.'
  },
  faq: {
    title: 'Perguntas',
    items: [
      {
        question: 'É gratuito?',
        answer:
          'Sim. Os endpoints alojados são gratuitos, com um limite de 60 pedidos por minuto. O código tem licença MIT.'
      },
      {
        question: 'O StatsMCP é oficial?',
        answer:
          'Não. O StatsMCP é independente e não está associado a nenhum instituto de estatística, nem é aprovado por nenhum. Os dados vêm diretamente da API pública de cada instituto.'
      },
      {
        question: 'Guardam as minhas perguntas?',
        answer:
          'Não. Não guardamos registos, e este site não usa cookies nem ferramentas de análise. O seu assistente envia ao nosso servidor apenas palavras de pesquisa e códigos de tabelas. O seu fornecedor de IA continua a ver a sua conversa. Leia a página de privacidade.'
      },
      {
        question: 'Posso ligar vários países?',
        answer:
          'Sim. Ligue https://statsmcp.dev/mcp uma vez e pergunte sobre qualquer país. Para usar só um instituto, ligue o respetivo endpoint a partir da página Países.',
        link: 'countries/'
      },
      {
        question: 'Posso executá-lo no meu próprio computador?',
        answer:
          'Sim. Os servidores estão no npm. Na secção Ligar, abra o separador Executar localmente. Assim, as suas perguntas vão apenas para o instituto de estatística.'
      },
      {
        question: 'Como posso pedir a inclusão do meu país?',
        answer:
          'Abra uma issue no GitHub. Podemos adicionar a maioria dos institutos que têm uma API pública.'
      }
    ]
  },
  footer: {
    disclaimer:
      'Não associado a nenhum instituto de estatística, nem aprovado por nenhum.',
    product: 'Produto',
    openSource: 'Código aberto',
    legal: 'Informação legal',
    documentation: 'Documentação',
    licences: 'Licenças de dados por país',
    privacy: 'Privacidade',
    security: 'Segurança',
    builtBy: 'Criado por',
    about: 'Sobre',
    guides: 'Guias de configuração',
    terms: 'Termos de serviço',
    contact: 'Contacto'
  },
  privacy: {
    title: 'Privacidade',
    intro: 'O StatsMCP não regista os seus pedidos.',
    points: [
      'O endpoint alojado não escreve registos. Não guardamos as suas perguntas, as chamadas de ferramentas nem os resultados.',
      'O limitador de pedidos conta os pedidos de cada endereço IP durante um minuto. Depois disso, não os guarda.',
      'Este site não usa cookies, ferramentas de análise nem scripts de terceiros. Os tipos de letra estão no nosso próprio servidor.',
      'A Cloudflare opera o endpoint e este site. A Cloudflare processa os pedidos como nosso fornecedor de alojamento, ao abrigo da política de privacidade da Cloudflare.',
      'Os institutos de estatística recebem os pedidos de dados que o servidor envia às respetivas APIs. Estes pedidos não contêm o seu endereço IP.',
      'O fornecedor do seu assistente de IA, por exemplo a Anthropic ou a OpenAI, vê a sua conversa ao abrigo dos seus próprios termos.'
    ],
    questions: 'Dúvidas: abra uma issue no GitHub.'
  },
  licences: {
    title: 'Licenças de dados',
    intro:
      'O código do StatsMCP tem licença MIT. Os dados pertencem a cada instituto de estatística, e aplicam-se os respetivos termos.',
    attribution:
      'Se calcular novos números a partir dos dados, indique-o, por exemplo: «Fonte: SURS / Cálculos de <o seu nome>».'
  },
  notFound: {
    title: 'Página não encontrada',
    text: 'Esta página não existe.',
    home: 'Ir para a página inicial'
  }
};
