import { describe, it, expect } from 'vitest';
import formatCurrency from './formatCurrency';

describe('formatCurrency', () => {
  it('deve formatar um número positivo para o padrão monetário BRL (R$)', () => {
    const result = formatCurrency(1500.5);
    // Usa regex para lidar com espaço normal ou espaço não-quebrável (\u00A0) do Intl.NumberFormat
    expect(result).toMatch(/R\$\s?1\.500,50/);
  });

  it('deve formatar zero corretamente', () => {
    const result = formatCurrency(0);
    expect(result).toMatch(/R\$\s?0,00/);
  });

  it('deve formatar valores negativos corretamente', () => {
    const result = formatCurrency(-250.75);
    expect(result).toMatch(/-R\$\s?250,75/);
  });
});
