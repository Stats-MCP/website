import type { ClientSteps } from '@/data/client-text';

export const mk: ClientSteps = {
  claude: [
    'Отворете „Settings“, па „Connectors“.',
    'Изберете „Add custom connector“.',
    'Наречете го StatsMCP {code} и залепете ја крајната точка.',
    'Поставете прашање за {country}.'
  ],
  chatgpt: [
    'Вклучете го режимот за програмери („Developer mode“) во „Settings“.',
    'Отворете „Connectors“, па „Create“.',
    'Залепете ја крајната точка. Изберете без автентикација („No authentication“).'
  ],
  'claude-code': [
    'Извршете ја командата во вашиот терминал.',
    'Извршете /mcp за да ја проверите врската.'
  ],
  cursor: [
    'Изберете „Add to Cursor“ или додајте го блокот во .cursor/mcp.json.'
  ],
  vscode: [
    'Изберете „Install in VS Code“ или додајте го блокот во .vscode/mcp.json.',
    'Стартувајте го серверот од панелот MCP.'
  ],
  other: [
    'Додајте далечински сервер од типот http или streamable-http.',
    'Користете ја крајната точка. Без автентикација.'
  ],
  local: [
    'Потребен ви е Node.js 20 или понова верзија.',
    'Додајте ја оваа команда како stdio-сервер.'
  ]
};
