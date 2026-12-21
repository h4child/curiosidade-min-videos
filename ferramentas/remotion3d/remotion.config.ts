import {Config} from '@remotion/cli/config';
import fs from 'fs';
import path from 'path';
// Procura o chrome-headless-shell em /opt/pw-browsers (qualquer versão); senão deixa o Remotion baixar o dele.
const root = '/opt/pw-browsers';
try {
  const d = fs.readdirSync(root).filter(x => x.startsWith('chromium_headless_shell')).sort().pop();
  const exe = d && path.join(root, d, 'chrome-headless-shell-linux64', 'chrome-headless-shell');
  if (exe && fs.existsSync(exe)) Config.setBrowserExecutable(exe);
} catch (e) {}
Config.setChromiumOpenGlRenderer('angle');
