import React, { useState, useEffect } from 'react';
import type { DeliveryMethod, ItemCategory } from '../types/donation';

interface ItemDonationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CATEGORY_DATA: Record<
  ItemCategory,
  {
    label: string;
    sublabel: string;
    priorityTitle: string;
    priorityNote: string;
    priorities: string[];
  }
> = {
  roupas: {
    label: 'Roupas e Calçados',
    sublabel: 'Roupas, agasalhos e tênis',
    priorityTitle: 'PRIORIDADES EM ROUPAS E CALÇADOS',
    priorityNote: '*Peças limpas e bom estado de uso',
    priorities: ['Agasalhos', 'Moletons', 'Tênis infantil', 'Mochilas'],
  },
  alimentos: {
    label: 'Alimentos',
    sublabel: 'Cestas básicas, leite e grãos',
    priorityTitle: 'PRIORIDADES EM ALIMENTOS',
    priorityNote: '*Dentro do prazo de validade',
    priorities: ['Arroz e Feijão', 'Leite em pó', 'Óleo', 'Cesta básica'],
  },
  materiais: {
    label: 'Materiais',
    sublabel: 'cadernos, lápis e borracha',
    priorityTitle: 'PRIORIDADES EM MATERIAIS',
    priorityNote: '*Novos ou em ótimo estado',
    priorities: ['Cadernos', 'Lápis de cor', 'Mochilas', 'Papel A4'],
  },
};

const VOLUMES = [
  '1 sacola / até 5kg',
  '2 a 3 sacola / até 5kg',
  '1 caixa / Cesta',
  'Grande volume',
];

export const ItemDonationModal: React.FC<ItemDonationModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [step, setStep] = useState<'form' | 'confirmed'>('form');
  const [category, setCategory] = useState<ItemCategory>('roupas');
  const [volume, setVolume] = useState<string>(VOLUMES[0]);
  const [details, setDetails] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('caixa_postal');
  const [address, setAddress] = useState('');
  const [donorName, setDonorName] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    if (isOpen) {
      setStep('form');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const currentCat = CATEGORY_DATA[category];

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('confirmed');
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-box modal-wide"
        onClick={(e) => e.stopPropagation()}
      >
        {step === 'form' ? (
          <form onSubmit={handleConfirm}>
            <div className="delivery-header">
              <h2>Doar traz esperança</h2>
              <p>
                Cada doação fortalece o dia a dia dos nossos alunos. Escolha como
                deseja contribuir de forma simples e rápida.
              </p>
            </div>

            <div className="delivery-gray-panel">
              {/* Bloco 1: Categorias */}
              <div className="category-cards-row">
                <button
                  type="button"
                  className={`cat-card ${category === 'roupas' ? 'active' : ''}`}
                  onClick={() => setCategory('roupas')}
                >
                  <span className="cat-icon">👕</span>
                  <strong>Roupas e Calçados</strong>
                  <span>Roupas, agasalhos e tênis</span>
                </button>

                <button
                  type="button"
                  className={`cat-card ${category === 'alimentos' ? 'active' : ''}`}
                  onClick={() => setCategory('alimentos')}
                >
                  <span className="cat-icon">🧺</span>
                  <strong>Alimentos</strong>
                  <span>Cestas básicas, leite e grãos</span>
                </button>

                <button
                  type="button"
                  className={`cat-card ${category === 'materiais' ? 'active' : ''}`}
                  onClick={() => setCategory('materiais')}
                >
                  <span className="cat-icon">📓</span>
                  <strong>Materiais</strong>
                  <span>cadernos, lápis e borracha</span>
                </button>
              </div>

              {/* Bloco 2: Prioridades */}
              <div className="priority-box">
                <div className="priority-top">
                  <strong>{currentCat.priorityTitle}</strong>
                  <span>{currentCat.priorityNote}</span>
                </div>
                <div className="priority-tags">
                  {currentCat.priorities.map((item) => (
                    <span key={item} className="priority-tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bloco 3, 4 e 5 */}
              <div className="delivery-white-card">
                <div className="volume-row">
                  {VOLUMES.map((vol) => (
                    <button
                      type="button"
                      key={vol}
                      className={`vol-pill ${volume === vol ? 'active' : ''}`}
                      onClick={() => setVolume(vol)}
                    >
                      {vol}
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  className="delivery-input"
                  placeholder="Opcional: Descreve brevemente os itens (ex: 3 casacos infantis e 5kg de arroz)"
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                />

                <div className="delivery-method-row">
                  <button
                    type="button"
                    className={`delivery-option ${
                      deliveryMethod === 'escola' ? 'active' : ''
                    }`}
                    onClick={() => setDeliveryMethod('escola')}
                  >
                    <span className="opt-icon">📍</span>
                    <div>
                      <strong>Entregar na escola</strong>
                    </div>
                  </button>

                  <button
                    type="button"
                    className={`delivery-option ${
                      deliveryMethod === 'caixa_postal' ? 'active' : ''
                    }`}
                    onClick={() => setDeliveryMethod('caixa_postal')}
                  >
                    <span className="opt-icon">📮</span>
                    <div>
                      <strong>Caixa postal</strong>
                      <span>Enviado pelos correios</span>
                    </div>
                  </button>
                </div>

                {deliveryMethod === 'caixa_postal' && (
                  <div className="postal-extra-fields">
                    <input
                      type="text"
                      className="delivery-input"
                      placeholder="Ex: Rua Maciel Pinheiro, 420 - Centro"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      required
                    />
                    <div className="form-row-2">
                      <input
                        type="text"
                        className="delivery-input"
                        placeholder="Seu nome"
                        value={donorName}
                        onChange={(e) => setDonorName(e.target.value)}
                        required
                      />
                      <input
                        type="tel"
                        className="delivery-input"
                        placeholder="(83) 99999-9999"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                )}

                <div className="delivery-footer-row">
                  <span className="privacy-note">
                    Seus dados são usados para organizar o recebimento.
                  </span>
                  <button type="submit" className="btn-primary-green">
                    Confirmar doação →
                  </button>
                </div>
              </div>
            </div>
          </form>
        ) : (
          <div className="delivery-confirmed-view">
            <div className="delivery-gray-panel">
              <div className="summary-white-card">
                <div className="success-circle">✓</div>
                <h3>Obrigado pelo seu gesto!</h3>
                <p>
                  Sua intenção de doação foi registrada com sucesso.
                  <br />
                  Nossa casa entrará em contato em breve.
                </p>

                <div className="summary-receipt">
                  <div className="receipt-row">
                    <span>Doador:</span>
                    <strong>
                      {deliveryMethod === 'caixa_postal' && donorName.trim()
                        ? donorName
                        : 'Anônimo'}
                    </strong>
                  </div>
                  <div className="receipt-row">
                    <span>Categoria:</span>
                    <strong>{currentCat.label}</strong>
                  </div>
                  <div className="receipt-row">
                    <span>Volume:</span>
                    <strong>{volume}</strong>
                  </div>
                  <div className="receipt-row">
                    <span>Modalidade:</span>
                    <strong>
                      {deliveryMethod === 'caixa_postal'
                        ? 'Caixa postal'
                        : 'Entregar na escola'}
                    </strong>
                  </div>
                </div>
              </div>
            </div>

            <button
              className="btn-modal-full-green"
              style={{ marginTop: '20px' }}
              onClick={onClose}
            >
              Voltar ao início
            </button>
          </div>
        )}
      </div>
    </div>
  );
};