import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { StudioPage } from './StudioPage';

const meta = {
  title: 'Páginas/Estúdio',
  component: StudioPage,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof StudioPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Completa: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByRole('heading', { level: 1 })).toHaveLength(1);

    // Todo link interno precisa apontar para uma parte que existe.
    for (const link of canvas.getAllByRole('link')) {
      const href = link.getAttribute('href') ?? '';
      if (href.startsWith('#')) {
        await expect(canvasElement.querySelector(href)).not.toBeNull();
      }
    }
  },
};
