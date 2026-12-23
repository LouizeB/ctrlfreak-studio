import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { Link } from '../Link';
import { Text } from '../Text';
import { Card } from './Card';

const meta = {
  title: 'Componentes/Card',
  component: Card,
  tags: ['autodocs'],
  args: {
    title: 'Pass the Stroke',
    label: 'Em estudo',
    tone: 'neutral',
    headingLevel: 2,
    children: <Text>Desenhos e palpites que passam de mão em mão até virar um álbum.</Text>,
  },
  argTypes: {
    children: { control: false, description: 'O conteúdo do cartão.' },
    tone: { control: 'inline-radio', options: ['neutral', 'collection', 'affection'] },
    headingLevel: { control: 'inline-radio', options: [2, 3, 4] },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '22rem' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Apresenta um projeto. A faixa no topo lembra a barra de uma janela. O cartão inteiro não é clicável: a ação fica em um Link dentro dele.',
      },
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Neutro: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('article')).toBeVisible();
    await expect(canvas.getByRole('heading', { level: 2 })).toHaveTextContent('Pass the Stroke');
  },
};

export const ComLink: Story = {
  name: 'Com link',
  args: {
    title: 'Sapa Quiz',
    tone: 'affection',
    children: (
      <>
        <Text>Um quiz com humor dos anos 2000 e um resultado com a sua cara.</Text>
        <Link href="#sapa-quiz">Ver o projeto Sapa Quiz</Link>
      </>
    ),
  },
};

export const TemaEscuro: Story = {
  name: 'Tema escuro',
  globals: { theme: 'dark' },
  args: { tone: 'collection' },
};
