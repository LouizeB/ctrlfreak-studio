import type { Preview } from '@storybook/react-vite';
import '../src/styles.css';

const preview: Preview = {
  parameters: {
    a11y: { test: 'error' },
    options: { storySort: { order: ['Comece aqui', 'Componentes', ['Texto', 'Botão', 'Link', 'Card', 'Seção'], 'Páginas'] } },
  },
  globalTypes: {
    theme: {
      description: 'Tema',
      toolbar: {
        title: 'Tema',
        icon: 'paintbrush',
        items: [
          { value: 'light', title: 'Claro' },
          { value: 'dark', title: 'Escuro' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    (Story, { globals, parameters }) => (
      <div
        className={parameters.layout === 'fullscreen' ? undefined : 'cf-surface'}
        data-theme={globals.theme}
      >
        <Story />
      </div>
    ),
  ],
};

export default preview;
