import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { Button } from './Button';

const meta = {
  title: 'Componentes/Botão',
  component: Button,
  tags: ['autodocs'],
  args: {
    children: 'Explorar jogos',
    variant: 'primary',
    disabled: false,
    onClick: fn(),
  },
  argTypes: {
    children: { control: 'text', description: 'Texto do botão. Comece com um verbo.' },
    variant: { control: 'inline-radio', options: ['primary', 'secondary'] },
    disabled: { control: 'boolean', description: 'Deixa a ação indisponível.' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Dispara uma ação. Para levar a pessoa a outra página, use o componente Link, que é o próximo da fila.',
      },
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Principal: Story = {
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Explorar jogos' });
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Secundario: Story = {
  name: 'Secundário',
  args: { variant: 'secondary', children: 'Conhecer o estúdio' },
};

export const Indisponivel: Story = {
  name: 'Indisponível',
  args: { disabled: true, children: 'Sala cheia' },
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Sala cheia' });
    await expect(button).toBeDisabled();
    button.click();
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const Teclado: Story = {
  name: 'Uso pelo teclado',
  args: { children: 'Copiar convite' },
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Copiar convite' });
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const TemaEscuro: Story = {
  name: 'Tema escuro',
  globals: { theme: 'dark' },
  render: (args) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--cf-space-5)' }}>
      <Button {...args}>Explorar jogos</Button>
      <Button {...args} variant="secondary">
        Conhecer o estúdio
      </Button>
      <Button {...args} disabled>
        Sala cheia
      </Button>
    </div>
  ),
};
