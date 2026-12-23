// Lê os arquivos da pasta tokens/ e gera src/tokens/tokens.css.
import { mkdir, writeFile } from 'node:fs/promises';
import StyleDictionary from 'style-dictionary';
import { formats, transformGroups } from 'style-dictionary/enums';

const themes = {
  light: ':root, [data-theme="light"]',
  dark: '[data-theme="dark"]',
};

async function build(theme, selector) {
  const isDefault = theme === 'light';
  const sd = new StyleDictionary({
    source: ['tokens/base.json', `tokens/theme.${theme}.json`],
    log: { warnings: 'error', verbosity: 'verbose' },
    platforms: {
      css: {
        transformGroup: transformGroups.css,
        prefix: 'cf',
        files: [
          {
            destination: `${theme}.css`,
            format: formats.cssVariables,
            // O tema escuro só redefine as funções; os valores da base já existem.
            filter: (token) => isDefault || token.path[0] === 'theme',
            options: { selector, outputReferences: isDefault },
          },
        ],
      },
    },
  });
  const [file] = await sd.formatPlatform('css');
  return file.output;
}

const css = [];
for (const [theme, selector] of Object.entries(themes)) {
  css.push(await build(theme, selector));
}

await mkdir('src/tokens', { recursive: true });
await writeFile('src/tokens/tokens.css', css.join('\n'));
console.log('Tokens gerados em src/tokens/tokens.css');
