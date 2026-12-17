export type PaymentMethod = 'Pix' | 'Cartão' | 'Boleto';

/** `once`: cobrança única. `monthly`: cobrança recorrente todo mês. */
export type DonationFrequency = 'once' | 'monthly';

export interface MoneyDonation {
  amount: number;
  donorName: string;
  donorEmail: string;
  message: string;
  paymentMethod: PaymentMethod;
  frequency: DonationFrequency;
  showOnMural: boolean;
}
