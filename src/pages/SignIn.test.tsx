import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import SignIn from './SignIn';
import { AuthProvider } from '../hooks/auth';

describe('Integração: Fluxo de Autenticação (SignIn + AuthProvider)', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('deve autenticar o usuário e salvar a sessão no localStorage com credenciais válidas', async () => {
    const user = userEvent.setup();

    render(
      <AuthProvider>
        <SignIn />
      </AuthProvider>
    );

    const emailInput = screen.getByPlaceholderText('e-mail');
    const passwordInput = screen.getByPlaceholderText('senha');
    const submitButton = screen.getByRole('button', { name: /acessar/i });

    await user.type(emailInput, 'hugohenrique1236@gmail.com');
    await user.type(passwordInput, '123');
    await user.click(submitButton);

    expect(localStorage.getItem('@minha-carteira:logged')).toBe('true');
  });

  it('deve exibir alerta e não autenticar quando as credenciais forem inválidas', async () => {
    const user = userEvent.setup();
    const alertMock = vi.spyOn(window, 'alert').mockImplementation(() => {});

    render(
      <AuthProvider>
        <SignIn />
      </AuthProvider>
    );

    const emailInput = screen.getByPlaceholderText('e-mail');
    const passwordInput = screen.getByPlaceholderText('senha');
    const submitButton = screen.getByRole('button', { name: /acessar/i });

    await user.type(emailInput, 'invalido@email.com');
    await user.type(passwordInput, 'senhaerrada');
    await user.click(submitButton);

    expect(alertMock).toHaveBeenCalledWith('Senha ou usuário inválidos!');
    expect(localStorage.getItem('@minha-carteira:logged')).toBeNull();
  });
});
