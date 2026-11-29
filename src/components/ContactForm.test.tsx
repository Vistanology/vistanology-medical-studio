import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { ContactForm } from './ContactForm';

function renderForm(route = '/contato') {
  render(<MemoryRouter initialEntries={[route]}><ContactForm /></MemoryRouter>);
}

describe('ContactForm', () => {
  it('shows accessible validation errors and focuses the first invalid field', async () => {
    const user = userEvent.setup();
    renderForm();
    await user.click(screen.getByRole('button', { name: /preparar briefing/i }));
    expect(await screen.findByText('Informe seu nome.')).toBeInTheDocument();
    expect(screen.getByLabelText(/seu nome/i)).toHaveFocus();
    expect(screen.getByLabelText(/seu nome/i)).toHaveAttribute('aria-invalid', 'true');
  });

  it('prepares a reviewable briefing without sending data', async () => {
    const user = userEvent.setup();
    renderForm('/contato?especialidade=Cardiologia&formato=Experiência%203D');
    expect(screen.getByLabelText(/especialidade/i)).toHaveValue('Cardiologia');
    expect(screen.getByLabelText(/formato desejado/i)).toHaveValue('Experiência 3D');

    await user.type(screen.getByLabelText(/seu nome/i), 'Ana Ribeiro');
    await user.type(screen.getByLabelText(/e-mail profissional/i), 'ana@exemplo.com');
    await user.type(screen.getByLabelText(/conte sobre o projeto/i), 'Quero uma presença digital completa para minha clínica.');
    await user.click(screen.getByRole('checkbox'));
    await user.click(screen.getByRole('button', { name: /preparar briefing/i }));

    expect(await screen.findByRole('heading', { name: /revise e envie/i })).toBeInTheDocument();
    expect(screen.getByText(/Nome: Ana Ribeiro/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /abrir no meu e-mail/i })).toHaveAttribute('href', expect.stringMatching(/^mailto:\?/));
  });

  it('copies the prepared briefing when the clipboard is available', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    const user = userEvent.setup();
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } });
    renderForm('/contato?especialidade=Neurologia');

    await user.type(screen.getByLabelText(/seu nome/i), 'Ana Ribeiro');
    await user.type(screen.getByLabelText(/e-mail profissional/i), 'ana@exemplo.com');
    await user.type(screen.getByLabelText(/conte sobre o projeto/i), 'Quero uma presença digital completa para minha clínica.');
    await user.click(screen.getByRole('checkbox'));
    await user.click(screen.getByRole('button', { name: /preparar briefing/i }));
    await user.click(await screen.findByRole('button', { name: /copiar briefing/i }));

    expect(writeText).toHaveBeenCalledOnce();
    expect(await screen.findByRole('button', { name: /briefing copiado/i })).toBeInTheDocument();
  });
});
