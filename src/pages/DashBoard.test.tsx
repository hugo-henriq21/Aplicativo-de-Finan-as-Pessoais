import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import DashBoard from './DashBoard';
import '@testing-library/jest-dom/vitest';


// Mock do ResponsiveContainer do Recharts para evitar erros de largura/altura zero no jsdom
vi.mock('recharts', async () => {
  const actual = await vi.importActual<typeof import('recharts')>('recharts');
  return {
    ...actual,
    ResponsiveContainer: ({ children }: { children: React.ReactNode }) => (
      <div style={{ width: 800, height: 400 }}>{children}</div>
    ),
  };
});

vi.mock('react-countup', () => ({
  default: ({ end }: { end: number }) => (
    <span>
      {end.toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}
    </span>
  ),
}));

describe('Integração: DashBoard (Filtros de Mês/Ano e Cálculos Financeiros)', () => {
  it('deve renderizar os cards de saldo, entradas e saídas com os valores do período inicial (Dezembro/2026)', async () => {
    render(<DashBoard />);

    // Valida títulos principais
    expect(screen.getByText('DashBoard')).toBeInTheDocument();
    expect(screen.getByText('saldo')).toBeInTheDocument();
    expect(screen.getByText('entradas')).toBeInTheDocument();
    expect(screen.getByText('saídas')).toBeInTheDocument();

    // Em Dezembro/2026 (baseado em gains.ts e expenses.ts):
    // Entradas = 2000 + 1000 = 3.000,00
    // Saídas = 119.90 + 325 + 99 + 78.50 = 622,40
    // Saldo = 3000 - 622.40 = 2.377,60
    expect(await screen.findByText('3.000,00')).toBeInTheDocument();
    expect(await screen.findByText('622,40')).toBeInTheDocument();
    expect(await screen.findByText('2.377,60')).toBeInTheDocument();

    // Valida o feedback dinâmico do MessageBox para saldo positivo
    expect(screen.getByText('Muito Bem!')).toBeInTheDocument();
  });

  it('deve recalcular os valores e atualizar o MessageBox ao trocar o mês e o ano nos filtros', async () => {
    const user = userEvent.setup();
    render(<DashBoard />);

    // Captura os dois SelectInput da tela: [0] = Mês, [1] = Ano
    const [monthSelect, yearSelect] = screen.getAllByRole('combobox');

    // Troca o ano para 2025 e o mês para Fevereiro (value = "2"), onde não há entradas nem saídas
    await user.selectOptions(yearSelect, '2025');
    await user.selectOptions(monthSelect, '2');

    // Como Entradas = 0 e Saídas = 0, o saldo é 0 e o MessageBox deve exibir a mensagem neutra ("Ufa!")
    expect(await screen.findByText('Ufa!')).toBeInTheDocument();
    expect(
      screen.getByText('Neste mês, você gastou exatamente o que ganhou.')
    ).toBeInTheDocument();

    // Agora troca para Janeiro (value = "1") de 2025:
    // Entradas = 1.800,00 | Saídas = 115 + 315 + 95 + 95 = 620,00 | Saldo = 1.180,00
    await user.selectOptions(monthSelect, '1');

    expect(await screen.findByText('1.800,00')).toBeInTheDocument();
    expect(await screen.findByText('620,00')).toBeInTheDocument();
    expect(await screen.findByText('1.180,00')).toBeInTheDocument();
    expect(screen.getByText('Muito Bem!')).toBeInTheDocument();
  });
});
