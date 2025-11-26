import React from 'react';
import { Team, GameSettings } from '../types';
import { Trophy, Crown, RefreshCcw, ArrowRight, Home } from 'lucide-react';

interface ScoreBoardProps {
  teams: { team1: Team; team2: Team };
  targetScore: number;
  onNextRound: () => void;
  onRestart: () => void;
  onExitGame: () => void;
  isGameOver: boolean;
}

const ScoreBoard: React.FC<ScoreBoardProps> = ({ teams, targetScore, onNextRound, onRestart, onExitGame, isGameOver }) => {
  const leader = teams.team1.score > teams.team2.score ? teams.team1 : teams.team2.score > teams.team1.score ? teams.team2 : null;
  
  return (
    <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl overflow-hidden animate-fade-in p-8 text-center">
      {isGameOver ? (
        <div className="mb-8">
           <div className="flex justify-center mb-4">
             <Crown size={64} className="text-yellow-400 fill-yellow-400 animate-bounce" />
           </div>
           <h2 className="text-4xl font-black text-gray-800 mb-2">HEDEFE ULAŞTINIZ!</h2>
           <p className="text-xl text-gray-600">
             Kazanan: <span className={`font-bold ${leader?.id === 1 ? 'text-blue-600' : 'text-red-600'}`}>{leader ? leader.name : 'Beraberlik!'}</span>
           </p>
        </div>
      ) : (
        <div className="mb-8">
           <h2 className="text-3xl font-bold text-gray-800 mb-2">Tur Tamamlandı</h2>
           <p className="text-gray-500">Puan Durumu</p>
        </div>
      )}

      {/* Scores */}
      <div className="flex items-center justify-center gap-8 mb-12">
        {/* Team 1 */}
        <div className="flex flex-col items-center">
          <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center text-4xl font-bold text-blue-600 mb-4 border-4 border-blue-200">
            {teams.team1.score}
          </div>
          <h3 className="text-lg font-bold text-gray-800">{teams.team1.name}</h3>
          <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2 overflow-hidden">
             <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${Math.min(100, (teams.team1.score / targetScore) * 100)}%` }}></div>
          </div>
        </div>

        <div className="text-2xl font-bold text-gray-300">VS</div>

        {/* Team 2 */}
        <div className="flex flex-col items-center">
          <div className="w-24 h-24 rounded-full bg-red-100 flex items-center justify-center text-4xl font-bold text-red-600 mb-4 border-4 border-red-200">
            {teams.team2.score}
          </div>
          <h3 className="text-lg font-bold text-gray-800">{teams.team2.name}</h3>
           <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2 overflow-hidden">
             <div className="bg-red-600 h-2.5 rounded-full" style={{ width: `${Math.min(100, (teams.team2.score / targetScore) * 100)}%` }}></div>
          </div>
        </div>
      </div>

      <div className="text-sm text-gray-400 mb-8 font-medium">
        Hedef Puan: {targetScore}
      </div>

      <div className="flex flex-col md:flex-row gap-4 justify-center">
        {isGameOver ? (
          <button
            onClick={onRestart}
            className="flex items-center justify-center gap-2 px-8 py-3 bg-gray-800 text-white rounded-xl hover:bg-gray-900 transition shadow-lg font-bold w-full md:w-auto"
          >
            <RefreshCcw size={20} />
            Yeni Oyun
          </button>
        ) : (
           <>
             <button
               onClick={onExitGame}
               className="flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 hover:text-red-600 hover:border-red-200 transition font-bold w-full md:w-auto"
             >
               <Home size={20} />
               Ana Menü
             </button>
             <button
              onClick={onNextRound}
              className="flex items-center justify-center gap-2 px-8 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition shadow-lg font-bold w-full md:w-auto"
            >
              Sıradaki Tur
              <ArrowRight size={20} />
            </button>
           </>
        )}
      </div>
    </div>
  );
};

export default ScoreBoard;