import type { PaymentMethod } from '@/domain/entities/money-donation';

function formatDate(date: Date): string {
  return date.toLocaleDateString('pt-BR');
}

interface MoneyPaymentStepProps {
  paymentMethod: PaymentMethod;
  amount: number;
  recurring: boolean;
  nextChargeDate: Date;
  isSubmitting: boolean;
  onPaid: () => void;
}

export function MoneyPaymentStep({
  paymentMethod,
  amount,
  recurring,
  nextChargeDate,
  isSubmitting,
  onPaid,
}: MoneyPaymentStepProps) {
  return (
    <div className="payment-step">
      <span className="eyebrow-green">{paymentMethod.toUpperCase()} SELECIONADO</span>

      <div className="payment-value">
        R$ {amount}
        {recurring && <small>/mês</small>}
      </div>
      <p className="modal-subtitle">
        {recurring
          ? `Cobrança mensal. A próxima será em ${formatDate(nextChargeDate)}. Você pode cancelar quando quiser.`
          : 'Sua contribuição faz a diferença!'}
      </p>

      <div className="qr-box">
        <svg width="150" height="150" viewBox="0 0 100 100" fill="#0f2942">
          <rect x="10" y="10" width="25" height="25" fill="none" stroke="#0f2942" strokeWidth="5" />
          <rect x="17" y="17" width="11" height="11" />
          <rect x="65" y="10" width="25" height="25" fill="none" stroke="#0f2942" strokeWidth="5" />
          <rect x="72" y="17" width="11" height="11" />
          <rect x="10" y="65" width="25" height="25" fill="none" stroke="#0f2942" strokeWidth="5" />
          <rect x="17" y="72" width="11" height="11" />
          <rect x="45" y="15" width="10" height="10" />
          <rect x="45" y="35" width="10" height="25" />
          <rect x="15" y="45" width="20" height="10" />
          <rect x="65" y="45" width="25" height="10" />
          <rect x="50" y="70" width="15" height="20" />
          <rect x="75" y="65" width="15" height="25" />
        </svg>
        <span>Escaneie o QR Code</span>
      </div>

      <div className="pix-copy-box">
        <strong>Pix copia e cola</strong>
        <span>Código demonstrativo</span>
        <code>000201...DEMONSTRACAO</code>
      </div>

      <button
        className="btn-modal-full-green"
        onClick={onPaid}
        disabled={isSubmitting}
      >
        Já realizei o pagamento
      </button>
    </div>
  );
}
