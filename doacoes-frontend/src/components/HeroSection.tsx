import React from 'react';
import type { MuralBrick } from '../types/donation';

interface HeroSectionProps {
  bricks: MuralBrick[];
  onDonateClick: () => void;
  onVolunteerClick: () => void;
  onViewMuralClick: () => void;
}

// 8 fileiras de 4 tijolos (32 espaços) para cobrir 100% do coração de cima a baixo
const TOTAL_HEART_SLOTS = 31; // 31 tijolos + 1 botão central "Ver mural completo"

export const HeroSection: React.FC<HeroSectionProps> = ({
  bricks,
  onDonateClick,
  onVolunteerClick,
  onViewMuralClick,
}) => {
  // Preenche todos os espaços do coração; conforme novas doações chegam, elas substituem e enriquecem a parede
  const filledBricks = Array.from({ length: TOTAL_HEART_SLOTS }, (_, i) => {
    if (bricks.length === 0) {
      return {
        id: `placeholder-${i}`,
        name: 'Seja um doador',
        message: 'Faça parte dessa história!',
        color: i % 2 === 0 ? 'teal' : 'green',
      } as MuralBrick;
    }
    // Prioriza as doações mais recentes no centro/topo e completa o restante do coração
    const reversedBricks = [...bricks].reverse();
    return reversedBricks[i % reversedBricks.length];
  });

  // Divide em 8 fileiras de 4 colunas, inserindo o botão "Ver mural completo" no centro (fileira 4, posição 2)
  const rows: Array<Array<{ type: 'brick'; data: MuralBrick; key: string } | { type: 'cta' }>> = [];
  let brickCursor = 0;

  for (let r = 0; r < 8; r++) {
    const rowItems: Array<{ type: 'brick'; data: MuralBrick; key: string } | { type: 'cta' }> = [];
    for (let c = 0; c < 4; c++) {
      if (r === 3 && c === 1) {
        rowItems.push({ type: 'cta' });
      } else {
        const brick = filledBricks[brickCursor];
        rowItems.push({
          type: 'brick',
          data: brick,
          key: `${brick.id}-${r}-${c}`,
        });
        brickCursor++;
      }
    }
    rows.push(rowItems);
  }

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
              <div className="heart-masonry-wall">
                {rows.map((row, rowIndex) => (
                  <div
                    key={rowIndex}
                    className={`heart-masonry-row ${
                      rowIndex % 2 === 1 ? 'offset' : ''
                    }`}
                  >
                    {row.map((item) =>
                      item.type === 'cta' ? (
                        <button
                          key="cta-center"
                          className="heart-brick center-cta"
                          onClick={onViewMuralClick}
                        >
                          Ver mural
                          <br />
                          completo
                        </button>
                      ) : (
                        <div
                          key={item.key}
                          className={`heart-brick ${
                            item.data.color === 'navy' ? 'teal' : item.data.color
                          }`}
                        >
                          <strong>{item.data.name}</strong>
                          <span>{item.data.message}</span>
                        </div>
                      )
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};