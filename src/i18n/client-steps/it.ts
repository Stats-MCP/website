import type { ClientSteps } from '@/data/client-text';

export const it: ClientSteps = {
  claude: [
    'Apri «Settings», poi «Connectors».',
    'Seleziona «Add custom connector».',
    'Chiamalo StatsMCP {code} e incolla l’endpoint.',
    'Fai una domanda sulle statistiche ufficiali ({country}).'
  ],
  chatgpt: [
    'In «Settings» attiva la modalità sviluppatore («Developer mode»).',
    'Apri «Connectors», poi «Create».',
    'Incolla l’endpoint. Come autenticazione scegli «No authentication».'
  ],
  'claude-code': [
    'Esegui il comando nel terminale.',
    'Esegui /mcp per verificare la connessione.'
  ],
  cursor: [
    'Seleziona «Add to Cursor» oppure aggiungi il blocco a .cursor/mcp.json.'
  ],
  vscode: [
    'Seleziona «Install in VS Code» oppure aggiungi il blocco a .vscode/mcp.json.',
    'Avvia il server dal pannello MCP.'
  ],
  other: [
    'Aggiungi un server remoto di tipo http o streamable-http.',
    'Indica l’endpoint. Non serve alcuna autenticazione.'
  ],
  local: [
    'Serve Node.js 20 o una versione successiva.',
    'Aggiungi questo comando come server stdio.'
  ]
};
