import React from 'react';

interface NavbarProps {
  activeSection: 'inicio' | 'como-doar' | 'mural' | 'participe';
  onNavigate: (section: 'inicio' | 'como-doar' | 'mural' | 'participe') => void;
  onOpenAccess: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenAccess,
}) => {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <div
          className="navbar-brand"
          onClick={() => onNavigate('inicio')}
          role="button"
          tabIndex={0}
        >
          <img
            src="/logo.png"
            alt="Casa São Domingos Sávio"
            className="navbar-logo"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = 'none';
            }}
          />
          <div className="navbar-title">
            <span>Casa São</span>
            <span>Domingos Sávio</span>
          </div>
        </div>

        <nav className="navbar-links">
          <button
            className={`nav-link ${activeSection === 'inicio' ? 'active' : ''}`}
            onClick={() => onNavigate('inicio')}
          >
            Início
          </button>
          <button
            className={`nav-link ${activeSection === 'como-doar' ? 'active' : ''}`}
            onClick={() => onNavigate('como-doar')}
          >
            Como doar
          </button>
          <button
            className={`nav-link ${activeSection === 'mural' ? 'active' : ''}`}
            onClick={() => onNavigate('mural')}
          >
            Mural
          </button>
          <button
            className={`nav-link ${activeSection === 'participe' ? 'active' : ''}`}
            onClick={() => onNavigate('participe')}
          >
            Participe
          </button>
          <button className="btn-access" onClick={onOpenAccess}>
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            Acesso
          </button>
        </nav>
      </div>
    </header>
  );
};