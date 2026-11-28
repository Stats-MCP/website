import type { ClientSteps } from '@/data/client-text';

export const pl: ClientSteps = {
  claude: [
    'Otwórz „Settings”, a potem „Connectors”.',
    'Wybierz „Add custom connector”.',
    'Nazwij go StatsMCP {code} i wklej punkt końcowy.',
    'Zadaj pytanie o statystyki ({country}).'
  ],
  chatgpt: [
    'W „Settings” włącz tryb dewelopera („Developer mode”).',
    'Otwórz „Connectors”, a potem „Create”.',
    'Wklej punkt końcowy. Jako uwierzytelnianie wybierz „No authentication”.'
  ],
  'claude-code': [
    'Uruchom polecenie w terminalu.',
    'Uruchom /mcp, aby sprawdzić połączenie.'
  ],
  cursor: ['Wybierz „Add to Cursor” albo dodaj blok do .cursor/mcp.json.'],
  vscode: [
    'Wybierz „Install in VS Code” albo dodaj blok do .vscode/mcp.json.',
    'Uruchom serwer z panelu MCP.'
  ],
  other: [
    'Dodaj zdalny serwer typu http lub streamable-http.',
    'Podaj punkt końcowy. Uwierzytelnianie nie jest potrzebne.'
  ],
  local: [
    'Potrzebujesz Node.js 20 lub nowszego.',
    'Dodaj to polecenie jako serwer stdio.'
  ]
};
