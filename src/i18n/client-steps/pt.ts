import type { ClientSteps } from '@/data/client-text';

export const pt: ClientSteps = {
  claude: [
    'Abra «Settings» e, depois, «Connectors».',
    'Selecione «Add custom connector».',
    'Dê-lhe o nome StatsMCP {code} e cole o endpoint.',
    'Faça uma pergunta sobre estatísticas ({country}).'
  ],
  chatgpt: [
    'Ative o modo de programador («Developer mode») em «Settings».',
    'Abra «Connectors» e, depois, «Create».',
    'Cole o endpoint. Em autenticação, escolha «No authentication».'
  ],
  'claude-code': [
    'Execute o comando no seu terminal.',
    'Execute /mcp para verificar a ligação.'
  ],
  cursor: ['Selecione «Add to Cursor» ou adicione o bloco a .cursor/mcp.json.'],
  vscode: [
    'Selecione «Install in VS Code» ou adicione o bloco a .vscode/mcp.json.',
    'Inicie o servidor a partir do painel MCP.'
  ],
  other: [
    'Adicione um servidor remoto do tipo http ou streamable-http.',
    'Use o endpoint. Sem autenticação.'
  ],
  local: [
    'Precisa do Node.js 20 ou de uma versão posterior.',
    'Adicione este comando como servidor stdio.'
  ]
};
