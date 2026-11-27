import type { ClientSteps } from '@/data/client-text';

export const cs: ClientSteps = {
  claude: [
    'Otevřete „Settings“ a pak „Connectors“.',
    'Vyberte „Add custom connector“.',
    'Pojmenujte ho StatsMCP {code} a vložte endpoint.',
    'Položte otázku ke statistikám ({country}).'
  ],
  chatgpt: [
    'V „Settings“ zapněte vývojářský režim („Developer mode“).',
    'Otevřete „Connectors“ a pak „Create“.',
    'Vložte endpoint. Zvolte možnost bez ověření („No authentication“).'
  ],
  'claude-code': [
    'Spusťte příkaz ve svém terminálu.',
    'Příkazem /mcp ověřte připojení.'
  ],
  cursor: [
    'Vyberte „Add to Cursor“, nebo přidejte blok do souboru .cursor/mcp.json.'
  ],
  vscode: [
    'Vyberte „Install in VS Code“, nebo přidejte blok do souboru .vscode/mcp.json.',
    'Spusťte server z panelu MCP.'
  ],
  other: [
    'Přidejte vzdálený server typu http nebo streamable-http.',
    'Použijte endpoint. Bez ověření.'
  ],
  local: [
    'Potřebujete Node.js 20 nebo novější.',
    'Přidejte tento příkaz jako server stdio.'
  ]
};
