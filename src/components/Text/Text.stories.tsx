import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { Text } from './Text';

const meta = {
  title: 'Componentes/Texto',
  component: Text,
  tags: ['autodocs'],
  args: { children: 'A gente cria o que queria que existisse.', variant: 'body' },
  argTypes: {
    children: { control: 'text', description: 'O texto.' },
    variant: {
      control: 'select',
      options: ['display', 'title', 'body', 'caption', 'system'],
    },
    as: { control: 'select', options: [undefined, 'h1', 'h2', 'h3', 'h4', 'p', 'span'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Todos os textos da marca. `variant` define a aparência; `as` define o que o texto é para quem usa leitor de tela.',
      },
    },
  },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Corpo: Story = {};

export const Escala: Story = {
  name: 'Todos os tamanhos',
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--cf-space-5)' }}>
      <Text variant="display">Tem cinco minutos ou uma turma inteira?</Text>
      <Text variant="title">Três apostas para começar</Text>
      <Text>Escolhe uma experiência pra jogar, criar ou mandar no grupo.</Text>
      <Text variant="caption">Dura cerca de cinco minutos.</Text>
      <Text variant="system">Ctrl + Create.</Text>
    </div>
  ),
};

export const AparenciaESignificado: Story = {
  name: 'Aparência e significado',
  args: { variant: 'title', as: 'h3', children: 'Parece título, e é de nível 3' },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('heading', { level: 3 })).toBeVisible();
  },
};

export const TemaEscuro: Story = {
  name: 'Tema escuro',
  globals: { theme: 'dark' },
  args: { variant: 'display', as: 'h2', children: 'Criatividade fora de controle.' },
};
