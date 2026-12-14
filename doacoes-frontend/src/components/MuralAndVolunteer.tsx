import React, { useState } from 'react';
import type { MuralBrick } from '../types/donation';

interface MuralAndVolunteerProps {
  bricks: MuralBrick[];
  onReserveBrick: () => void;
}

export const MuralAndVolunteer: React.FC<MuralAndVolunteerProps> = ({
  bricks,
  onReserveBrick,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      setName('');
      setPhone('');
      setEmail('');
      setInterest('');
    }, 300);
  };

  return (
    <>
      {/* SEÇÃO 3: NOSSO MURAL */}
      <section id="mural" className="mural-section">
        <div className="container">
          <div className="mural-header">
            <h2 className="section-title-navy">Nosso mural</h2>
            <p className="mural-subtitle">
              Cada tijolo representa uma pessoa que escolheu sustentar essa
              história.
            </p>
          </div>

          <div className="mural-board">
            <div className="mural-grid">
              {bricks.map((brick, idx) => (
                <div
                  key={brick.id}
                  className={`mural-brick ${brick.color} ${
                    idx === 0 || idx === 5 ? 'wide' : ''
                  }`}
                >
                  <p className="brick-quote">"{brick.message}"</p>
                  <div className="brick-footer">
                    <span className="brick-author">{brick.name.toUpperCase()}</span>
                    {brick.amount && (
                      <span className="brick-amount">R$ {brick.amount}</span>
                    )}
                  </div>
                </div>
              ))}

              <button className="mural-brick reserve-slot" onClick={onReserveBrick}>
                <span className="plus-icon">+</span>
                <span className="reserve-text">Reserve seu tijolo</span>
              </button>
            </div>
          </div>

          <div className="mural-cta-banner">
            <div>
              <h3>Seu nome também pode morar aqui.</h3>
              <p>Doe, deixe sua mensagem e inspire outras pessoas.</p>
            </div>
            <button className="btn-primary-green" onClick={onReserveBrick}>
              Deixar minha marca →
            </button>
          </div>
        </div>
      </section>

      {/* SEÇÃO 4: PARTICIPE (VOLUNTÁRIO) */}
      <section id="participe" className="volunteer-section">
        <div className="container">
          <span className="eyebrow-green">PARTICIPE</span>

          <div className="volunteer-heading">
            <h2>Faça parte dessa história com a gente.</h2>
            <p>
              Seja com o seu tempo ou com suas habilidades, você ajuda a mudar
              realidades.
            </p>
          </div>

          <div className="volunteer-card">
            <div className="volunteer-card-header">Cadastro de voluntário</div>

            {submitted ? (
              <div className="volunteer-success">
                <div className="success-circle">✓</div>
                <h4>Cadastro recebido!</h4>
                <p>
                  Obrigado por se disponibilizar. Nossa equipe entrará em contato
                  em breve.
                </p>
                <button
                  className="btn-primary-green"
                  onClick={() => setSubmitted(false)}
                >
                  Enviar outro cadastro
                </button>
              </div>
            ) : (
              <form onSubmit={handleVolunteerSubmit} className="volunteer-form">
                <div className="form-row-2">
                  <div className="form-group">
                    <label>NOME COMPLETO</label>
                    <input
                      type="text"
                      placeholder="Seu nome"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>TELEFONE</label>
                    <input
                      type="tel"
                      placeholder="(00) 00000-0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>E-MAIL</label>
                  <input
                    type="email"
                    placeholder="voce@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>COMO GOSTARIA DE AJUDAR?</label>
                  <textarea
                    rows={3}
                    placeholder="Conte um pouco sobre seu interesse."
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                  />
                </div>

                <div className="volunteer-submit-wrap">
                  <button type="submit" className="btn-primary-green">
                    Quero ser voluntário →
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
};