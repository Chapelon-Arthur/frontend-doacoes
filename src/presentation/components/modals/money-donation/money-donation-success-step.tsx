interface MoneyDonationSuccessStepProps {
  recurring: boolean;
  nextChargeDate: Date;
  onClose: () => void;
}

export function MoneyDonationSuccessStep({
  recurring,
  nextChargeDate,
  onClose,
}: MoneyDonationSuccessStepProps) {
  return (
    <div className="success-step">
      <div className="success-circle-lg">✓</div>
      <h2>Solicitação enviada!</h2>
      <p>
        Recebemos os dados da sua doação. Sua solidariedade faz a diferença!
      </p>
      {recurring && (
        <p>
          Sua doação é mensal: a próxima cobrança será em{' '}
          {nextChargeDate.toLocaleDateString('pt-BR')}.
        </p>
      )}
      <button className="btn-modal-full-green" onClick={onClose}>
        Voltar ao início
      </button>
    </div>
  );
}
