import type { DonationFrequency } from '@/domain/entities/money-donation';

export function isRecurring(frequency: DonationFrequency): boolean {
  return frequency !== 'once';
}

/**
 * Data da próxima cobrança mensal a partir da data da primeira cobrança.
 * Mantém o mesmo dia do mês; quando ele não existe no mês seguinte
 * (ex.: 31 de janeiro), usa o último dia desse mês.
 */
export function nextMonthlyChargeDate(from: Date): Date {
  const year = from.getFullYear();
  const month = from.getMonth() + 1;
  const lastDayOfNextMonth = new Date(year, month + 1, 0).getDate();
  return new Date(
    year,
    month,
    Math.min(from.getDate(), lastDayOfNextMonth),
    from.getHours(),
    from.getMinutes(),
    from.getSeconds(),
  );
}
