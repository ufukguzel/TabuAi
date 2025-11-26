import React from 'react';
import { TabooCard } from '../types';

interface GameCardProps {
  card: TabooCard;
  isVisible: boolean;
}

const GameCard: React.FC<GameCardProps> = ({ card, isVisible }) => {
  if (!isVisible) {
    return (
      <div className="w-72 h-96 bg-indigo-900 rounded-xl shadow-2xl flex items-center justify-center border-4 border-white transform transition-all duration-500">
        <span className="text-white text-2xl font-bold tracking-widest opacity-20">TABU</span>
      </div>
    );
  }

  return (
    <div className="w-72 h-96 bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col border-2 border-gray-100 transform transition-all duration-300 hover:scale-105">
      {/* Header / Target Word */}
      <div className="bg-gradient-to-b from-indigo-500 to-indigo-600 p-6 text-center shadow-md">
        <h2 className="text-3xl font-black text-white uppercase tracking-wide drop-shadow-sm leading-tight">
          {card.word}
        </h2>
      </div>

      {/* Forbidden Words */}
      <div className="flex-1 p-6 flex flex-col justify-center space-y-4 bg-white">
        <div className="flex items-center justify-center mb-2">
           <span className="text-xs font-bold text-red-500 uppercase tracking-widest border border-red-200 px-2 py-1 rounded">Yasak Kelimeler</span>
        </div>
        {card.forbidden.map((word, index) => (
          <div key={index} className="flex items-center justify-center">
            <span className="text-xl font-semibold text-gray-700 text-center border-b-2 border-transparent hover:border-red-100 transition-colors">
              {word}
            </span>
          </div>
        ))}
      </div>
      
      {/* Decorative footer line */}
      <div className="h-2 bg-red-500 w-full"></div>
    </div>
  );
};

export default GameCard;
