import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { Card } from '../Card';
import { Link } from '../Link';
import { Text } from '../Text';
import { Section } from './Section';

const actions = (
  <>
    <Link href="#jogos" variant="primary">
      Explorar jogos
    </Link>
    <Link href="#estudio" variant="secondary">
      Conhecer o estúdio
    </Link>
  </>
);

const projects = (
  <>
    <Card title="Sapa Quiz" label="Em estudo" tone="affection">
      <Text>Um quiz com humor dos anos 2000 e um resultado com a sua cara.</Text>
    </Card>
    <Card title="Pass the Stroke" label="Em estudo" tone="collection">
      <Text>Desenhos e palpites que passam de mão em mão até virar um álbum.</Text>
    </Card>
    <Card title="Onde Tô?" label="Em estudo">
      <Text>Um lugar, um palpite e uma pista para querer conhecer outro.</Text>
    </Card>
  </>
);

const meta = {
  title: 'Componentes/Seção',
  component: Section,
  tags: ['autodocs'],
  args: {
    title: 'Tem cinco minutos ou uma turma inteira?',
    intro: 'Escolhe uma experiência pra jogar, criar ou mandar no grupo.',
    headingLevel: 1,
    layout: 'row',
    children: actions,
  },
  argTypes: {
    children: { control: false, description: 'O conteúdo da seção.' },
    headingLevel: { control: 'inline-radio', options: [1, 2] },
    layout: { control: 'inline-radio', options: ['stack', 'row', 'grid'] },
    theme: { control: 'inline-radio', options: [undefined, 'light', 'dark'] },
  },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Uma faixa da página, com título e conteúdo. Cada seção vira um ponto de parada para quem navega com leitor de tela.',
      },
    },
  },
} satisfies Meta<typeof Section>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Abertura: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole('region', { name: 'Tem cinco minutos ou uma turma inteira?' }),
    ).toBeVisible();
    await expect(canvas.getByRole('heading', { level: 1 })).toBeVisible();
  },
};

export const GradeDeCartoes: Story = {
  name: 'Grade de cartões',
  args: {
    title: 'Três apostas para começar',
    intro: undefined,
    headingLevel: 2,
    layout: 'grid',
    children: projects,
  },
};

export const PecasJuntas: Story = {
  name: 'As cinco peças juntas',
  parameters: { controls: { disable: true } },
  render: () => (
    <main>
      <Section
        headingLevel={1}
        theme="dark"
        title="Tem cinco minutos ou uma turma inteira?"
        intro="Escolhe uma experiência pra jogar, criar ou mandar no grupo."
        layout="row"
      >
        {actions}
      </Section>
      <Section id="jogos" title="Três apostas para começar" layout="grid">
        {projects}
      </Section>
    </main>
  ),
};
