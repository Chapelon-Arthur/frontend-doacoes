import React from 'react';
import type { MuralBrick } from '../types/donation';

interface HeroSectionProps {
  bricks: MuralBrick[];
  onDonateClick: () => void;
  onVolunteerClick: () => void;
  onViewMuralClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  bricks,
  onDonateClick,
  onVolunteerClick,
  onViewMuralClick,
}) => {
  return (
    <section id="inicio" className="hero-section">
      <div className="hero-bg-diagonal" />

      <div className="hero-container">
        <div className="hero-left">
          <div className="badge-pill">
            <span>♥</span> MURAL SOLIDÁRIO
          </div>

          <h1 className="hero-title">
            <span className="text-green">Se junte ao nosso</span>
            <br />
            <span className="text-navy">mural solidário.</span>
          </h1>

          <p className="hero-subtitle">
            Escolha um valor, deixe seu nome, e transforme sua doação em um
            tijolo desta grande corrente de cuidado.
          </p>

          <div className="hero-actions">
            <button className="btn-primary-green" onClick={onDonateClick}>
              Quero doar →
            </button>
            <button className="btn-outline" onClick={onVolunteerClick}>
              Quero ser voluntário →
            </button>
          </div>

          <div className="hero-divider" />

          <div className="hero-avatars-row">
            <div className="avatar-stack">
              <span className="avatar teal">AP</span>
              <span className="avatar green">JP</span>
              <span className="avatar teal">MR</span>
              <span className="avatar green">EB</span>
            </div>
            <div className="avatar-text">
              <strong>Pessoas reais</strong>
              <span>construindo essa história.</span>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="heart-card">
            <h3 className="heart-card-title">Mural de doadores</h3>

            <div className="heart-mask-wrapper">
              <div className="heart-bricks-grid">
                {bricks.slice(0, 8).map((brick, index) => (
                  <React.Fragment key={brick.id}>
                    {index === 4 && (
                      <button
                        className="heart-brick center-cta"
                        onClick={onViewMuralClick}
                      >
                        Ver mural
                        <br />
                        completo
                      </button>
                    )}
                    <div className={`heart-brick ${brick.color}`}>
                      <strong>{brick.name}</strong>
                      <span>{brick.message}</span>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};