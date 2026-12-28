// Prova que uma mudança resolve o que diz: o teste falha no código antigo e passa no novo.
// Uso: npm run prova -- src/components/Button/Button.stories.tsx [--peca-nova]
import { execFileSync, spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { stripVTControlCharacters } from 'node:util';

const args = process.argv.slice(2);
const isNewPiece = args.includes('--peca-nova');
const [test] = args.filter((arg) => !arg.startsWith('--'));

const git = (...params) => execFileSync('git', params, { encoding: 'utf8' }).trim();

function refuse(reason) {
  console.error(`\nRECUSADO: ${reason}`);
  process.exitCode = 1;
}

function runTests(cwd, files, report) {
  spawnSync('npm', ['run', 'tokens'], { cwd, stdio: 'ignore' });
  const { stdout, stderr } = spawnSync(
    'npx',
    ['vitest', 'run', ...files, '--reporter=json', `--outputFile=${report}`],
    { cwd, encoding: 'utf8' },
  );
  if (!existsSync(report)) throw new Error(`Os testes não rodaram.\n${stdout}\n${stderr}`);

  const { success, testResults } = JSON.parse(readFileSync(report, 'utf8'));
  const tests = testResults.flatMap((file) => file.assertionResults);
  const failed = tests.filter(({ status }) => status === 'failed');
  // Arquivo que nem carregou não tem testes: é diferente de um teste que falhou.
  const notLoaded = testResults.filter((f) => f.status === 'failed' && !f.assertionResults.length);
  return { success, failed, notLoaded };
}

const firstLine = (text = '') =>
  stripVTControlCharacters(text)
    .split('\n')
    .find((line) => line.trim())
    ?.trim();
const list = (failed) =>
  failed.map((t) => `  - ${t.title}: ${firstLine(t.failureMessages[0])}`).join('\n');

function prove(temp) {
  const oldCode = path.join(temp, 'antigo');
  git('worktree', 'add', '-q', '--detach', oldCode, git('merge-base', 'origin/main', 'HEAD'));
  mkdirSync(path.dirname(path.join(oldCode, test)), { recursive: true });
  copyFileSync(test, path.join(oldCode, test));
  execFileSync('npm', ['ci', '--prefer-offline', '--no-audit', '--no-fund'], {
    cwd: oldCode,
    stdio: 'ignore',
  });

  console.log('1. Código antigo...');
  const before = runTests(oldCode, [test], path.join(temp, 'antes.json'));
  if (before.success) return refuse('o teste passa sem a sua mudança.');
  if (before.notLoaded.length && !isNewPiece) {
    const reason = firstLine(before.notLoaded[0].message);
    return refuse(
      `o teste nem carregou no código antigo. Se a peça é nova, use --peca-nova.\n  ${reason}`,
    );
  }
  console.log(before.failed.length ? list(before.failed) : '  - a peça ainda não existia');

  console.log('2. Código novo...');
  const after = runTests(process.cwd(), [test], path.join(temp, 'depois.json'));
  if (!after.success) return refuse(`o teste ainda falha.\n${list(after.failed)}`);

  console.log('3. Todos os outros testes...');
  const all = runTests(process.cwd(), [], path.join(temp, 'todos.json'));
  if (!all.success) return refuse(`a mudança quebrou outro teste.\n${list(all.failed)}`);

  console.log('\nPROVADO: falhava antes, passa agora, e nada mais quebrou.');
}

if (!test || !existsSync(test)) {
  refuse('diga qual arquivo de exemplos prova a mudança.');
} else {
  const temp = mkdtempSync(path.join(tmpdir(), 'prova-'));
  try {
    prove(temp);
  } finally {
    rmSync(temp, { recursive: true, force: true });
    git('worktree', 'prune');
  }
}
