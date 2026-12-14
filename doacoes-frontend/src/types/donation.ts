export type BrickColor = 'navy' | 'green' | 'teal';

export interface MuralBrick {
  id: string;
  name: string;
  message: string;
  amount?: number;
  color: BrickColor;
}

export type ItemCategory = 'roupas' | 'alimentos' | 'materiais';
export type DeliveryMethod = 'escola' | 'caixa_postal';
export type PaymentMethod = 'Pix' | 'Cartão' | 'Boleto';