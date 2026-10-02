import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';

import { calculateExperience } from '@/lib/experience';

describe('calculateExperience', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('deve calcular a experiência em português por padrão', () => {
    jest.setSystemTime(new Date(2026, 9, 3));

    expect(calculateExperience()).toBe('3 anos e 9 meses');
  });

  it('deve calcular a experiência em inglês', () => {
    jest.setSystemTime(new Date(2026, 9, 3));

    expect(calculateExperience('EN')).toBe('3 years and 9 months');
  });

  it('deve ajustar os meses quando o dia atual é anterior ao dia de início', () => {
    jest.setSystemTime(new Date(2026, 9, 2));

    expect(calculateExperience()).toBe('3 anos e 8 meses');
  });

  it('deve tratar o singular em inglês', () => {
    jest.setSystemTime(new Date(2023, 1, 3));

    expect(calculateExperience('EN')).toBe('0 years and 1 month');
  });

  it('deve tratar o singular em português', () => {
    jest.setSystemTime(new Date(2023, 1, 3));

    expect(calculateExperience()).toBe('0 anos e 1 mes');
  });

  it('deve calcular corretamente a virada de ano', () => {
    jest.setSystemTime(new Date(2024, 0, 2));

    expect(calculateExperience()).toBe('0 anos e 11 meses');
  });
});