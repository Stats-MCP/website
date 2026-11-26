import type { ClientSteps } from '@/data/client-text';

export const ro: ClientSteps = {
  claude: [
    'Deschideți „Settings”, apoi „Connectors”.',
    'Selectați „Add custom connector”.',
    'Denumiți-l StatsMCP {code} și lipiți endpointul.',
    'Puneți o întrebare despre {country}.'
  ],
  chatgpt: [
    'Activați modul pentru dezvoltatori („Developer mode”) din „Settings”.',
    'Deschideți „Connectors”, apoi „Create”.',
    'Lipiți endpointul. Alegeți fără autentificare („No authentication”).'
  ],
  'claude-code': [
    'Rulați comanda în terminal.',
    'Rulați /mcp pentru a verifica conexiunea.'
  ],
  cursor: [
    'Selectați „Add to Cursor” sau adăugați blocul în .cursor/mcp.json.'
  ],
  vscode: [
    'Selectați „Install in VS Code” sau adăugați blocul în .vscode/mcp.json.',
    'Porniți serverul din panoul MCP.'
  ],
  other: [
    'Adăugați un server la distanță de tip http sau streamable-http.',
    'Folosiți endpointul. Fără autentificare.'
  ],
  local: [
    'Aveți nevoie de Node.js 20 sau de o versiune mai nouă.',
    'Adăugați această comandă ca server stdio.'
  ]
};
