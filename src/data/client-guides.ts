import type { FaqItem } from '@/i18n/ui';

export interface ClientGuide {
  /** Id of the client in `clients`. */
  clientId: string;
  name: string;
  seoTitle: string;
  description: string;
  title: string;
  intro: string;
  requirements: string[];
  faq: FaqItem[];
}

export const guidesPath = 'connect/';

export const guidePath = (guide: ClientGuide): string =>
  `${guidesPath}${guide.clientId}/`;

export const clientGuides: ClientGuide[] = [
  {
    clientId: 'claude',
    name: 'Claude',
    seoTitle: 'Claude MCP server for official statistics — StatsMCP',
    description:
      'Add StatsMCP to Claude as a custom connector. Ask Claude about official figures from national statistics offices and Eurostat, with sources.',
    title: 'Add official statistics to Claude',
    intro:
      'Connect StatsMCP to Claude as a custom connector. Claude can then search the tables of national statistics offices and Eurostat, and give each figure with its source.',
    requirements: [
      'A Claude plan that allows custom connectors.',
      'Claude on the web or in the desktop app.'
    ],
    faq: [
      {
        question: 'Is StatsMCP free in Claude?',
        answer:
          'Yes. The endpoint is free and needs no account or API key. Your Claude plan must allow custom connectors.'
      },
      {
        question: 'Why does Claude not use the connector?',
        answer:
          'Make sure that the connector is on for the chat. Open the tools menu in the message box and check StatsMCP. Then name the country and the measure in your question.'
      },
      {
        question: 'Can I connect only one country?',
        answer:
          'Yes. Use the endpoint of that office from the list on this page. Claude then sees only the tables of that office.'
      }
    ]
  },
  {
    clientId: 'chatgpt',
    name: 'ChatGPT',
    seoTitle: 'ChatGPT MCP connector for official statistics — StatsMCP',
    description:
      'Add StatsMCP to ChatGPT as a custom connector in developer mode. Get official statistics from national offices and Eurostat, with the source.',
    title: 'Add official statistics to ChatGPT',
    intro:
      'Connect StatsMCP to ChatGPT as a custom connector in developer mode. ChatGPT can then search official tables and answer with the figures and their source.',
    requirements: [
      'A ChatGPT plan that allows developer mode and custom connectors.',
      'ChatGPT on the web, to create the connector.'
    ],
    faq: [
      {
        question: 'What is developer mode in ChatGPT?',
        answer:
          'Developer mode is a ChatGPT setting. It lets you add your own MCP servers as connectors. Turn it on in the ChatGPT settings.'
      },
      {
        question: 'Why choose no authentication?',
        answer:
          'The StatsMCP endpoints are public and read-only. They need no sign-in, no OAuth and no API key.'
      },
      {
        question: 'Is it safe to turn on developer mode for StatsMCP?',
        answer:
          'StatsMCP has only read-only tools. It cannot change data in your account or in other places. ChatGPT shows a warning because other MCP servers can have tools that write data.'
      }
    ]
  },
  {
    clientId: 'claude-code',
    name: 'Claude Code',
    seoTitle: 'Claude Code MCP server for official statistics — StatsMCP',
    description:
      'Add StatsMCP to Claude Code with one command. Use official figures from national statistics offices and Eurostat in scripts and reports.',
    title: 'Add official statistics to Claude Code',
    intro:
      'Add StatsMCP to Claude Code with one command. Claude Code can then use official figures in scripts, notebooks, reports and data checks.',
    requirements: ['Claude Code in your terminal.'],
    faq: [
      {
        question: 'How do I add StatsMCP to all my projects?',
        answer:
          'Add --scope user to the command. Without it, Claude Code adds the server only to the current project.'
      },
      {
        question: 'How do I check the connection?',
        answer:
          'Run /mcp in Claude Code. StatsMCP shows as connected, with its four tools.'
      },
      {
        question: 'Can I run StatsMCP without the hosted endpoint?',
        answer:
          'Yes. Use the npm packages as a stdio server, for example: claude mcp add statsmcp-eu -- npx -y @statsmcp/eurostat'
      }
    ]
  },
  {
    clientId: 'cursor',
    name: 'Cursor',
    seoTitle: 'Cursor MCP server for official statistics — StatsMCP',
    description:
      'Install StatsMCP in Cursor with one click or with mcp.json. The Cursor agent gets official figures from statistics offices and Eurostat.',
    title: 'Add official statistics to Cursor',
    intro:
      'Install StatsMCP in Cursor with one click, or add it to mcp.json. The Cursor agent can then use official figures when it writes code, analyses or reports.',
    requirements: ['Cursor with MCP support.'],
    faq: [
      {
        question: 'Where is the Cursor MCP file?',
        answer:
          'For one project, use .cursor/mcp.json in the project folder. For all projects, use ~/.cursor/mcp.json in your home folder.'
      },
      {
        question: 'How do I check the connection?',
        answer:
          'Open the MCP section in the Cursor settings. When StatsMCP is connected, it shows a green dot and its tools.'
      },
      {
        question: 'Can I connect only one country?',
        answer:
          'Yes. Replace the URL in mcp.json with the endpoint of that office from the list on this page.'
      }
    ]
  },
  {
    clientId: 'vscode',
    name: 'VS Code',
    seoTitle: 'VS Code MCP server for official statistics — StatsMCP',
    description:
      'Install StatsMCP in VS Code with one click or with .vscode/mcp.json. GitHub Copilot agent mode gets official figures with the source.',
    title: 'Add official statistics to VS Code',
    intro:
      'Install StatsMCP in VS Code with one click, or add it to .vscode/mcp.json. GitHub Copilot in agent mode can then use official figures in your work.',
    requirements: ['VS Code with GitHub Copilot in agent mode.'],
    faq: [
      {
        question: 'How do I add StatsMCP to all workspaces?',
        answer:
          'Run the command MCP: Open User Configuration and add the same block there.'
      },
      {
        question: 'Why do I not see the StatsMCP tools?',
        answer:
          'Open Copilot Chat in agent mode and select the tools icon. Make sure that the StatsMCP tools are on. If the server is stopped, start it from the MCP panel.'
      },
      {
        question: 'Can I connect only one country?',
        answer:
          'Yes. Replace the URL in mcp.json with the endpoint of that office from the list on this page.'
      }
    ]
  }
];

export const guidesHub = {
  seoTitle: 'Connect official statistics to your AI assistant — StatsMCP',
  description:
    'Step-by-step guides to add the free StatsMCP server to Claude, ChatGPT, Claude Code, Cursor and VS Code. One endpoint, no sign-up, no API key.',
  title: 'Connect StatsMCP to your AI assistant',
  intro:
    'StatsMCP works in every assistant that supports remote MCP servers. Pick your assistant for the exact steps.'
};
