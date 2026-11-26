import type { ClientSteps } from '@/data/client-text';

export const sq: ClientSteps = {
  claude: [
    'Hapni «Settings», pastaj «Connectors».',
    'Zgjidhni «Add custom connector».',
    'Emërtojeni StatsMCP {code} dhe ngjitni pikën e qasjes.',
    'Bëni një pyetje për statistikat ({country}).'
  ],
  chatgpt: [
    'Aktivizoni modalitetin e zhvilluesit («Developer mode») te «Settings».',
    'Hapni «Connectors», pastaj «Create».',
    'Ngjitni pikën e qasjes. Zgjidhni «No authentication» (pa autentikim).'
  ],
  'claude-code': [
    'Ekzekutoni komandën në terminalin tuaj.',
    'Ekzekutoni /mcp për të kontrolluar lidhjen.'
  ],
  cursor: ['Zgjidhni «Add to Cursor» ose shtoni bllokun në .cursor/mcp.json.'],
  vscode: [
    'Zgjidhni «Install in VS Code» ose shtoni bllokun në .vscode/mcp.json.',
    'Nisni serverin nga paneli MCP.'
  ],
  other: [
    'Shtoni një server në distancë të tipit http ose streamable-http.',
    'Përdorni pikën e qasjes. Pa autentikim.'
  ],
  local: [
    'Ju duhet Node.js 20 ose një version më i ri.',
    'Shtojeni këtë komandë si server stdio.'
  ]
};
