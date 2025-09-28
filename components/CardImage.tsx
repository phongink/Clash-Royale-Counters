import React from 'react';
import { Card } from '../types';

interface CardImageProps {
    imageUrl: string;
    altText: string;
    elixir?: number;
    rarity?: Card['rarity'];
    onClick?: () => void;
    className?: string;
    isSelected?: boolean;
}

const CardImage: React.FC<CardImageProps> = ({ imageUrl, altText, elixir, rarity, onClick, className = '', isSelected = false }) => {
    
    const rarityColorClasses: Record<Card['rarity'], string> = {
        'Common': 'border-slate-500',
        'Rare': 'border-orange-400',
        'Epic': 'border-purple-500',
        'Legendary': 'border-cyan-400',
        'Champion': 'border-yellow-300',
    };

    const baseBorderStyle = rarity ? rarityColorClasses[rarity] : 'border-slate-600';

    const borderStyle = isSelected 
        ? 'border-4 border-yellow-400 shadow-[0_0_20px_theme(colors.yellow.400)]' 
        : `border-2 ${baseBorderStyle}`;

    return (
        <div 
            onClick={onClick}
            className={`
                relative bg-slate-800 rounded-lg p-1 transition-all duration-200 ease-in-out group
                ${borderStyle}
                ${onClick ? 'cursor-pointer hover:scale-105 hover:!border-green-400' : ''}
                ${className}
            `}
            aria-label={altText}
            role={onClick ? 'button' : 'img'}
        >
            <img 
                src={imageUrl} 
                alt={altText}
                className="w-full h-auto rounded-md"
                loading="lazy"
            />
            {elixir !== undefined && (
                <div 
                    style={{
                        backgroundImage: "url('https://www.deckshop.pro/img/card-elixir-bg.png')",
                        backgroundSize: 'contain',
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'center'
                    }}
                    className="absolute -top-2 -left-2 w-8 h-8 flex items-center justify-center font-bungee text-white text-sm"
                    aria-hidden="true"
                >
                    {elixir}
                </div>
            )}
        </div>
    );
};

export default CardImage;
