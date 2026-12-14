import React from 'react';

interface HowToDonateProps {
  onSelectAmount: (amount: number) => void;
  onOpenDeliveryModal: () => void;
}

const DONATION_TIERS = [
  {
    amount: 30,
    description: 'Ajuda a manter a alimentação e o cuidado das crianças.',
  },
  {
    amount: 80,
    description: 'Contribui com a educação e os materiais de aprendizagem.',
  },
  {
    amount: 150,
    description: 'Ajuda a manter as atividades educativas e culturais da Casa.',
  },
];

export const HowToDonate: React.FC<HowToDonateProps> = ({
  onSelectAmount,
  onOpenDeliveryModal,
}) => {
  return (
    <section id="como-doar" className="donate-section">
      <div className="container">
        <div className="donate-header">
          <div>
            <span className="eyebrow-green">ESCOLHA COMO AJUDAR</span>
            <h2 className="section-title-navy">Toda doação constrói.</h2>
          </div>
          <p className="donate-header-note">
            Contribua com um valor ou entregue itens essenciais
            <br />
            diretamente à casa.
          </p>
        </div>

        <div className="tiers-grid">
          {DONATION_TIERS.map((tier) => (
            <div key={tier.amount} className="tier-card">
              <div>
                <span className="tier-label">CONTRIBUIÇÃO</span>
                <p className="tier-prefix">Com</p>
                <div className="tier-amount">R$ {tier.amount}</div>
                <p className="tier-desc">{tier.description}</p>
              </div>

              <button
                className="tier-action-link"
                onClick={() => onSelectAmount(tier.amount)}
              >
                Doar este valor →
              </button>
            </div>
          ))}
        </div>

        <div className="physical-donation-bar">
          <div className="physical-items-group">
            <div className="physical-item">
              <div className="physical-icon yellow">🍴</div>
              <div>
                <strong>Alimentos</strong>
                <span>Não perecíveis e cestas básicas</span>
              </div>
            </div>

            <div className="physical-item">
              <div className="physical-icon green">👕</div>
              <div>
                <strong>Roupas e materiais</strong>
                <span>Peças em bom estado e materiais escolares</span>
              </div>
            </div>
          </div>

          <button className="btn-teal" onClick={onOpenDeliveryModal}>
            Combinar entrega
          </button>
        </div>
      </div>
    </section>
  );
};