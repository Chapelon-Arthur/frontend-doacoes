import React, { useState, useEffect } from 'react';
import type { PaymentMethod } from '../types/donation';

interface MoneyDonationModalProps {
  isOpen: boolean;
  initialAmount: number;
  onClose: () => void;
  onCompleteDonation: (data: {
    amount: number;
    name: string;
    message: string;
    showOnMural: boolean;
  }) => void;
}

const PRESET_VALUES = [30, 50, 100, 150, 250, 500];

export const MoneyDonationModal: React.FC<MoneyDonationModalProps> = ({
  isOpen,
  initialAmount,
  onClose,
  onCompleteDonation,
}) => {
  const [step, setStep] = useState<'form' | 'payment' | 'success'>('form');
  const [selectedAmount, setSelectedAmount] = useState<number>(initialAmount || 30);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Pix');
  const [showOnMural, setShowOnMural] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setStep('form');
      setSelectedAmount(initialAmount || 30);
      setCustomAmount('');
    }
  }, [isOpen, initialAmount]);

  if (!isOpen) return null;

  const finalAmount = customAmount ? Number(customAmount) || selectedAmount : selectedAmount;

  const handleConfirmForm = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handlePaymentDone = () => {
    onCompleteDonation({
      amount: finalAmount,
      name: name.trim() || 'Anônimo',
      message: message.trim() || 'Feliz por contribuir com essa história!',
      showOnMural,
    });
    setStep('success');
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        {step !== 'success' && (
          <button className="modal-close-btn" onClick={onClose} aria-label="Fechar">
            ✕
          </button>
        )}

        {step === 'form' && (
          <form onSubmit={handleConfirmForm}>
            <span className="eyebrow-green">FAÇA PARTE</span>
            <h2 className="modal-title">Quanto você quer doar?</h2>
            <p className="modal-subtitle">
              Toda contribuição mantém a Casa de portas abertas.
            </p>

            <div className="amount-grid">
              {PRESET_VALUES.map((val) => (
                <button
                  type="button"
                  key={val}
                  className={`amount-pill ${
                    !customAmount && selectedAmount === val ? 'active' : ''
                  }`}
                  onClick={() => {
                    setSelectedAmount(val);
                    setCustomAmount('');
                  }}
                >
                  R$ {val}
                </button>
              ))}
            </div>

            <div className="form-group">
              <label>OUTRO VALOR</label>
              <div className="currency-input">
                <span>R$</span>
                <input
                  type="number"
                  min="1"
                  placeholder="0,00"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                />
              </div>
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label>NOME</label>
                <input
                  type="text"
                  placeholder="Seu nome"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>E-MAIL</label>
                <input
                  type="email"
                  placeholder="voce@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label>MEIO DE PAGAMENTO</label>
              <div className="payment-methods-row">
                {(['Pix', 'Cartão', 'Boleto'] as PaymentMethod[]).map((method) => (
                  <button
                    type="button"
                    key={method}
                    className={`method-pill ${paymentMethod === method ? 'active' : ''}`}
                    onClick={() => setPaymentMethod(method)}
                  >
                    {method}
                  </button>
                ))}
              </div>
            </div>

            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={showOnMural}
                onChange={(e) => setShowOnMural(e.target.checked)}
              />
              <span>Quero que minha doação e mensagem apareçam no mural.</span>
            </label>

            {showOnMural && (
              <div className="form-group" style={{ marginTop: '10px' }}>
                <input
                  type="text"
                  placeholder="Escreva uma mensagem curta para o mural (opcional)"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>
            )}

            <button type="submit" className="btn-modal-full-green">
              Confirmar
            </button>
          </form>
        )}

        {step === 'payment' && (
          <div className="payment-step">
            <span className="eyebrow-green">
              {paymentMethod.toUpperCase()} SELECIONADO
            </span>

            <div className="payment-value">R$ {finalAmount}</div>
            <p className="modal-subtitle">Sua contribuição faz a diferença!</p>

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

            <button className="btn-modal-full-green" onClick={handlePaymentDone}>
              Já realizei o pagamento
            </button>
          </div>
        )}

        {step === 'success' && (
          <div className="success-step">
            <div className="success-circle-lg">✓</div>
            <h2>Solicitação enviada!</h2>
            <p>
              Recebemos os dados da sua doação. Sua solidariedade faz a
              diferença!
            </p>
            <button className="btn-modal-full-green" onClick={onClose}>
              Voltar ao início
            </button>
          </div>
        )}
      </div>
    </div>
  );
};