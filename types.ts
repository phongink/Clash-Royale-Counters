export interface Card {
  name: string;
  imageUrl: string;
  elixir: number;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary' | 'Champion';
}
