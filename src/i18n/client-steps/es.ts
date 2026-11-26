import type { ClientSteps } from '@/data/client-text';

export const es: ClientSteps = {
  claude: [
    'Abre «Settings» y luego «Connectors».',
    'Selecciona «Add custom connector».',
    'Ponle el nombre StatsMCP {code} y pega el endpoint.',
    'Haz una pregunta sobre estadísticas ({country}).'
  ],
  chatgpt: [
    'Activa el modo de desarrollador («Developer mode») en «Settings».',
    'Abre «Connectors» y luego «Create».',
    'Pega el endpoint. En la autenticación, elige «No authentication».'
  ],
  'claude-code': [
    'Ejecuta el comando en tu terminal.',
    'Ejecuta /mcp para comprobar la conexión.'
  ],
  cursor: ['Selecciona «Add to Cursor» o añade el bloque a .cursor/mcp.json.'],
  vscode: [
    'Selecciona «Install in VS Code» o añade el bloque a .vscode/mcp.json.',
    'Inicia el servidor desde el panel MCP.'
  ],
  other: [
    'Añade un servidor remoto de tipo http o streamable-http.',
    'Usa el endpoint. Sin autenticación.'
  ],
  local: [
    'Necesitas Node.js 20 o una versión posterior.',
    'Añade este comando como servidor stdio.'
  ]
};
