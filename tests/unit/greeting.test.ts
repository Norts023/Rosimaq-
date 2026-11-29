import { describe, expect, it } from 'vitest';
import { greetingForHour, saoPauloHour } from '../../src/lib/greeting';

describe('greetingForHour', () => {
  it('usa as faixas de horário de São Paulo', () => {
    expect(greetingForHour(4)).toBe('Boa noite!');
    expect(greetingForHour(5)).toBe('Bom dia!');
    expect(greetingForHour(11)).toBe('Bom dia!');
    expect(greetingForHour(12)).toBe('Boa tarde!');
    expect(greetingForHour(17)).toBe('Boa tarde!');
    expect(greetingForHour(18)).toBe('Boa noite!');
    expect(greetingForHour(0)).toBe('Boa noite!');
  });
});

describe('saoPauloHour', () => {
  it('lê a hora no fuso de São Paulo, independente do fuso do servidor', () => {
    // 08:30 em Brasília (UTC-3) = 11:30 UTC
    expect(saoPauloHour(new Date('2026-11-29T11:30:00Z'))).toBe(8);
    // 04:59 em Brasília = 07:59 UTC
    expect(saoPauloHour(new Date('2026-11-29T07:59:00Z'))).toBe(4);
    // 00:00 em Brasília = 03:00 UTC
    expect(saoPauloHour(new Date('2026-11-29T03:00:00Z'))).toBe(0);
  });
});
