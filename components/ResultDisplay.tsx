import React from 'react';
import { Card } from '../types';
import CardImage from './CardImage';

interface ResultDisplayProps {
    selectedCard: Card | null;
    counterCards: Card[];
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ selectedCard, counterCards }) => {
    
    const renderContent = () => {
        if (!selectedCard) {
            return <p className="text-slate-300 text-center text-xl font-bungee">Select a card below to see its counters</p>;
        }

        return (
            <div className="w-full flex flex-col md:flex-row items-center justify-center gap-4 sm:gap-8 animate-fade-in">
                {/* Selected Card */}
                <div className="flex flex-col items-center gap-2 w-32 sm:w-40">
                    <p className="font-bungee text-lg text-red-400 text-center">Card to Counter</p>
                    <CardImage 
                        imageUrl={selectedCard.imageUrl} 
                        altText={selectedCard.name}
                        elixir={selectedCard.elixir}
                        rarity={selectedCard.rarity}
                    />
                </div>
                
                <div className="font-bungee text-4xl sm:text-6xl text-yellow-400 hidden md:block transform rotate-90 md:rotate-0">VS</div>

                {/* Counters */}
                <div className="flex-1 flex flex-col items-center gap-4 max-w-md">
                     <p className="font-bungee text-lg text-green-400 text-center">Effective Counters</p>
                     {counterCards.length > 0 ? (
                         <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-3">
                             {counterCards.map(card => (
                                 <CardImage
                                     key={card.name}
                                     imageUrl={card.imageUrl}
                                     altText={card.name}
                                     elixir={card.elixir}
                                     rarity={card.rarity}
                                 />
                             ))}
                         </div>
                     ) : (
                        <div className="flex items-center justify-center h-full p-4 text-center bg-slate-900/50 rounded-lg">
                            <p className="text-slate-400">No specific hard counters. Use good placement and elixir trades!</p>
                        </div>
                     )}
                </div>
            </div>
        );
    };

    return (
        <section className="w-full max-w-4xl min-h-[280px] bg-slate-800/50 backdrop-blur-md p-6 rounded-2xl border border-slate-600 shadow-lg flex items-center justify-center">
            {renderContent()}
        </section>
    );
};

export default ResultDisplay;
