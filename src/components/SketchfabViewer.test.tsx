import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { SketchfabViewer } from './SketchfabViewer';
import { specialties } from '../data/specialties';

describe('SketchfabViewer', () => {
  it('keeps third-party content unloaded until the visitor asks', async () => {
    const user = userEvent.setup();
    render(<SketchfabViewer model={specialties[0].model} />);

    expect(screen.queryByTitle(/modelo 3d interativo/i)).not.toBeInTheDocument();
    expect(screen.getByRole('img', { name: specialties[0].model.alt })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /carregar modelo 3d/i }));
    expect(await screen.findByTitle(/modelo 3d interativo/i)).toHaveAttribute('src', expect.stringContaining(specialties[0].model.id));
    expect(screen.getByRole('button', { name: /voltar ao pôster/i })).toBeInTheDocument();
  });
});
