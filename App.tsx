
import React, { useState, useCallback } from 'react';
import { Card } from './types';
import { CLASH_ROYALE_CARDS, COUNTER_CARDS } from './constants';
import CardSelector from './components/CardSelector';
import ResultDisplay from './components/ResultDisplay';

const App: React.FC = () => {
    const [selectedCard, setSelectedCard] = useState<Card | null>(null);

    const findCardByName = (name: string): Card | undefined => {
        const normalizedName = name.toLowerCase().replace(/[^a-z0-9]/g, '');
        return CLASH_ROYALE_CARDS.find(c => 
            c.name.toLowerCase().replace(/[^a-z0-9]/g, '') === normalizedName
        );
    };

    const handleSelectCard = useCallback((card: Card) => {
        setSelectedCard(card);
    }, []);
    
    const counterCardNames = selectedCard ? COUNTER_CARDS[selectedCard.name] || [] : [];
    const counterCards = counterCardNames.map(name => findCardByName(name)).filter((c): c is Card => !!c);

    return (
        <div className="min-h-screen bg-slate-900 text-white p-4 sm:p-8 bg-[url('https://picsum.photos/seed/clashbg/1920/1080')] bg-cover bg-center bg-fixed">
            <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-sm"></div>
            <div className="relative max-w-7xl mx-auto flex flex-col items-center">
                <header className="text-center mb-8">
                    <h1 className="font-bungee text-4xl sm:text-6xl text-yellow-400 drop-shadow-[0_4px_2px_rgba(0,0,0,0.5)]">
                        Clash Royale
                    </h1>
                    <h2 className="font-bungee text-2xl sm:text-4xl text-cyan-300 drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)]">
                        Card Counter
                    </h2>
                </header>

                <main className="w-full flex flex-col gap-8 items-center">
                    <ResultDisplay 
                        selectedCard={selectedCard}
                        counterCards={counterCards}
                    />
                    <CardSelector cards={CLASH_ROYALE_CARDS} onSelect={handleSelectCard} selectedCard={selectedCard}/>
                </main>
                 <footer className="mt-12 text-center text-slate-400 text-sm">
                    <p>Card images &copy; Supercell.</p>
                </footer>
            </div>
        </div>
    );
};

export default App;