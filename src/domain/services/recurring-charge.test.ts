import { describe, expect, it } from 'vitest';
import { isRecurring, nextMonthlyChargeDate } from './recurring-charge';

describe('nextMonthlyChargeDate', () => {
  it('mantém o mesmo dia no mês seguinte', () => {
    const next = nextMonthlyChargeDate(new Date(2026, 11, 16));
    expect([next.getFullYear(), next.getMonth(), next.getDate()]).toEqual([2027, 0, 16]);
  });

  it('usa o último dia quando o dia não existe no mês seguinte', () => {
    const next = nextMonthlyChargeDate(new Date(2027, 0, 31));
    expect([next.getFullYear(), next.getMonth(), next.getDate()]).toEqual([2027, 1, 28]);
  });

  it('respeita ano bissexto', () => {
    const next = nextMonthlyChargeDate(new Date(2028, 0, 30));
    expect([next.getMonth(), next.getDate()]).toEqual([1, 29]);
  });
});

describe('isRecurring', () => {
  it('só considera recorrente a frequência mensal', () => {
    expect(isRecurring('monthly')).toBe(true);
    expect(isRecurring('once')).toBe(false);
  });
});
