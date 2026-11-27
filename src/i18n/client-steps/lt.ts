import type { ClientSteps } from '@/data/client-text';

export const lt: ClientSteps = {
  claude: [
    'Atverkite „Settings“, tada „Connectors“.',
    'Pasirinkite „Add custom connector“.',
    'Pavadinkite jį StatsMCP {code} ir įklijuokite prieigos tašką.',
    'Užduokite klausimą apie statistiką ({country}).'
  ],
  chatgpt: [
    'Skiltyje „Settings“ įjunkite kūrėjo režimą („Developer mode“).',
    'Atverkite „Connectors“, tada „Create“.',
    'Įklijuokite prieigos tašką. Autentifikavimui pasirinkite „No authentication“.'
  ],
  'claude-code': [
    'Paleiskite komandą savo terminale.',
    'Paleiskite /mcp ir patikrinkite ryšį.'
  ],
  cursor: [
    'Pasirinkite „Add to Cursor“ arba įrašykite bloką į .cursor/mcp.json.'
  ],
  vscode: [
    'Pasirinkite „Install in VS Code“ arba įrašykite bloką į .vscode/mcp.json.',
    'Paleiskite serverį iš MCP skydelio.'
  ],
  other: [
    'Pridėkite nuotolinį serverį, kurio tipas http arba streamable-http.',
    'Naudokite prieigos tašką. Autentifikavimas nereikalingas.'
  ],
  local: [
    'Reikia Node.js 20 ar naujesnės versijos.',
    'Pridėkite šią komandą kaip stdio serverį.'
  ]
};
