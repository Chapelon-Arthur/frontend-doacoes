import { useState } from 'react';
import './App.css';
import type { MuralBrick } from './types/donation';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HowToDonate } from './components/HowToDonate';
import { MuralAndVolunteer } from './components/MuralAndVolunteer';
import { MoneyDonationModal } from './components/MoneyDonationModal';
import { ItemDonationModal } from './components/ItemDonationModal';

const INITIAL_BRICKS: MuralBrick[] = [
  {
    id: '1',
    name: 'Marina A.',
    message: 'Toda criança merece um lugar seguro para sonhar.',
    amount: 150,
    color: 'navy',
  },
  {
    id: '2',
    name: 'João e Rita',
    message: 'Com carinho, para que essa casa continue acolhendo.',
    amount: 250,
    color: 'green',
  },
  {
    id: '3',
    name: 'Anônimo',
    message: 'Um pequeno gesto pode abrir grandes caminhos.',
    amount: 50,
    color: 'navy',
  },
  {
    id: '4',
    name: 'Clara M.',
    message: 'Que nunca faltem afeto, cuidado e oportunidades.',
    amount: 50,
    color: 'teal',
  },
  {
    id: '5',
    name: 'Pedro L.',
    message: 'Obrigado por transformarem tantas histórias.',
    amount: 80,
    color: 'green',
  },
  {
    id: '6',
    name: 'Família Souza',
    message: 'Juntos, a gente constrói um futuro mais bonito.',
    amount: 300,
    color: 'navy',
  },
];

export function App() {
  const [activeSection, setActiveSection] = useState<
    'inicio' | 'como-doar' | 'mural' | 'participe'
  >('inicio');
  const [bricks, setBricks] = useState<MuralBrick[]>(INITIAL_BRICKS);
  const [moneyModalOpen, setMoneyModalOpen] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState(30);
  const [deliveryModalOpen, setDeliveryModalOpen] = useState(false);

  const handleNavigate = (
    section: 'inicio' | 'como-doar' | 'mural' | 'participe'
  ) => {
    setActiveSection(section);
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openMoneyModal = (amount = 30) => {
    setSelectedAmount(amount);
    setMoneyModalOpen(true);
  };

  const handleCompleteDonation = (data: {
    amount: number;
    name: string;
    message: string;
    showOnMural: boolean;
  }) => {
    if (data.showOnMural) {
      const colors: MuralBrick['color'][] = ['navy', 'green', 'teal'];
      const nextColor = colors[bricks.length % colors.length];
      setBricks((prev) => [
        ...prev,
        {
          id: String(Date.now()),
          name: data.name,
          message: data.message,
          amount: data.amount,
          color: nextColor,
        },
      ]);
    }
  };

  return (
    <div className="app-wrapper">
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenAccess={() => alert('Tela de Acesso administrativo em breve!')}
      />

      <main>
        <HeroSection
          bricks={bricks}
          onDonateClick={() => handleNavigate('como-doar')}
          onVolunteerClick={() => handleNavigate('participe')}
          onViewMuralClick={() => handleNavigate('mural')}
        />

        <HowToDonate
          onSelectAmount={(amount) => openMoneyModal(amount)}
          onOpenDeliveryModal={() => setDeliveryModalOpen(true)}
        />

        <MuralAndVolunteer
          bricks={bricks}
          onReserveBrick={() => openMoneyModal(30)}
        />
      </main>

      <MoneyDonationModal
        isOpen={moneyModalOpen}
        initialAmount={selectedAmount}
        onClose={() => setMoneyModalOpen(false)}
        onCompleteDonation={handleCompleteDonation}
      />

      <ItemDonationModal
        isOpen={deliveryModalOpen}
        onClose={() => setDeliveryModalOpen(false)}
      />
    </div>
  );
}

export default App;