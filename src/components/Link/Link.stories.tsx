import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { Button } from '../Button';
import { Text } from '../Text';
import { Link } from './Link';

const meta = {
  title: 'Componentes/Link',
  component: Link,
  tags: ['autodocs'],
  args: {
    href: '#estudio',
    children: 'Conhecer o estúdio',
    variant: 'text',
    external: false,
  },
  argTypes: {
    children: { control: 'text', description: 'Texto do link. Diga para onde ele leva.' },
    variant: { control: 'inline-radio', options: ['text', 'primary', 'secondary'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Leva a pessoa a outro lugar. Se a ação acontece na própria tela, use o Botão.',
      },
    },
  },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NoTexto: Story = {
  name: 'No meio do texto',
  render: (args) => (
    <Text>
      Quer saber quem fez? Dá para <Link {...args}>conhecer o estúdio</Link> em um minuto.
    </Text>
  ),
};

export const ComCaraDeBotao: Story = {
  name: 'Com cara de botão',
  args: { variant: 'primary', children: 'Explorar jogos', href: '#jogos' },
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'start', gap: 'var(--cf-space-5)' }}>
      <Link {...args} />
      <Button>Copiar convite</Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole('link', { name: 'Explorar jogos' });
    const button = canvas.getByRole('button', { name: 'Copiar convite' });
    await expect(link.offsetHeight).toBe(button.offsetHeight);
  },
};

export const OutraAba: Story = {
  name: 'Abre em outra aba',
  args: { external: true, children: 'Código no GitHub', href: 'https://github.com/LouizeB/ctrlfreak-studio' },
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole('link', {
      name: 'Código no GitHub (abre em outra aba)',
    });
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener');
  },
};

export const TemaEscuro: Story = {
  name: 'Tema escuro',
  globals: { theme: 'dark' },
  render: (args) => (
    <div style={{ display: 'grid', gap: 'var(--cf-space-5)', justifyItems: 'start' }}>
      <Text>
        Quer saber quem fez? Dá para <Link {...args}>conhecer o estúdio</Link>.
      </Text>
      <Link href="#jogos" variant="primary">
        Explorar jogos
      </Link>
    </div>
  ),
};
