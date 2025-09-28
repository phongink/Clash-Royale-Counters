import React, { useState, useMemo } from 'react';
import { Card } from '../types';
import CardImage from './CardImage';

interface CardSelectorProps {
    cards: Card[];
    onSelect: (card: Card) => void;
    selectedCard: Card | null;
}

const rarities: Card['rarity'][] = ['Common', 'Rare', 'Epic', 'Legendary', 'Champion'];
const sortOrders = [{id: 'asc', label: 'Low to High'}, {id: 'desc', label: 'High to Low'}];


const CardSelector: React.FC<CardSelectorProps> = ({ cards, onSelect, selectedCard }) => {
    const [filterRarity, setFilterRarity] = useState<Card['rarity'] | null>(null);
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc' | null>(null);

    const filteredAndSortedCards = useMemo(() => {
        let result = [...cards];

        if (filterRarity) {
            result = result.filter(card => card.rarity === filterRarity);
        }

        if (sortOrder) {
            result.sort((a, b) => sortOrder === 'asc' ? a.elixir - b.elixir : b.elixir - a.elixir);
        } else {
            // Default sort is already handled by the initial array creation in constants.ts
        }

        return result;
    }, [cards, filterRarity, sortOrder]);

    const FilterButton: React.FC<{onClick: () => void, isActive: boolean, children: React.ReactNode}> = ({onClick, isActive, children}) => (
        <button 
            onClick={onClick}
            className={`px-3 py-1 rounded-full text-xs sm:text-sm font-bold transition-colors ${isActive ? 'bg-cyan-500 text-white shadow-md' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}
        >
            {children}
        </button>
    );

    return (
        <section className="w-full max-w-5xl bg-slate-800/50 backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-slate-600 shadow-lg">
            <h3 className="font-bungee text-2xl text-center mb-6 text-cyan-300">Choose a Card to Counter</h3>
            
            <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4 sm:gap-6 mb-6">
                <div className="flex flex-wrap justify-center gap-2">
                    <span className="sr-only">Filter by rarity</span>
                    <FilterButton onClick={() => setFilterRarity(null)} isActive={!filterRarity}>All</FilterButton>
                    {rarities.map(r => (
                        <FilterButton key={r} onClick={() => setFilterRarity(r)} isActive={filterRarity === r}>{r}</FilterButton>
                    ))}
                </div>

                <div className="flex flex-wrap justify-center items-center gap-2">
                    <span className="text-slate-300 font-bold text-sm">Sort Elixir:</span>
                     <FilterButton onClick={() => setSortOrder(null)} isActive={!sortOrder}>Default</FilterButton>
                    {sortOrders.map(s => (
                         <FilterButton key={s.id} onClick={() => setSortOrder(s.id as 'asc' | 'desc')} isActive={sortOrder === s.id}>{s.label}</FilterButton>
                    ))}
                </div>
            </div>

            <div className="text-center text-slate-400 mb-4 text-sm font-semibold">
                <p>
                    Showing {filteredAndSortedCards.length} / {cards.length} cards
                </p>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-2 sm:gap-4">
                {filteredAndSortedCards.map((card) => (
                    <CardImage 
                        key={card.name}
                        imageUrl={card.imageUrl}
                        altText={card.name}
                        elixir={card.elixir}
                        rarity={card.rarity}
                        onClick={() => onSelect(card)}
                        isSelected={selectedCard?.name === card.name}
                    />
                ))}
            </div>
        </section>
    );
};

export default CardSelector;