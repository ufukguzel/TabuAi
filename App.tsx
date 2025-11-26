import React, { useState, useEffect } from 'react';
import { GameStatus, GameSettings, Team, TabooCard } from './types';
import SetupScreen from './components/SetupScreen';
import Gameplay from './components/Gameplay';
import ScoreBoard from './components/ScoreBoard';
import { generateTabooCards } from './services/geminiService';
import { FALLBACK_CARDS, DEFAULT_SETTINGS } from './constants';

const App: React.FC = () => {
  const [status, setStatus] = useState<GameStatus>(GameStatus.SETUP);
  const [settings, setSettings] = useState<GameSettings>(DEFAULT_SETTINGS);
  
  const [team1, setTeam1] = useState<Team>({ id: 1, name: 'Takım 1', score: 0, color: 'blue' });
  const [team2, setTeam2] = useState<Team>({ id: 2, name: 'Takım 2', score: 0, color: 'red' });
  
  const [cards, setCards] = useState<TabooCard[]>([]);
  const [isFetching, setIsFetching] = useState(false);

  // Initialize game
  const handleStartGame = async (t1Name: string, t2Name: string, gameSettings: GameSettings) => {
    setTeam1({ ...team1, name: t1Name, score: 0 });
    setTeam2({ ...team2, name: t2Name, score: 0 });
    setSettings(gameSettings);
    setStatus(GameStatus.LOADING);

    // Initial fetch
    await fetchCards(gameSettings.theme, true);
    setStatus(GameStatus.PLAYING);
  };

  const fetchCards = async (theme: string, isInitial: boolean = false) => {
    setIsFetching(true);
    try {
      const newCards = await generateTabooCards(theme, 10);
      if (isInitial) {
        setCards(newCards);
      } else {
        setCards(prev => [...prev, ...newCards]);
      }
    } catch (e) {
      console.error("Failed to load cards", e);
      if (isInitial) setCards(FALLBACK_CARDS);
    } finally {
      setIsFetching(false);
    }
  };

  const handleRoundEnd = (score1ToAdd: number, score2ToAdd: number) => {
    const newScore1 = team1.score + score1ToAdd;
    const newScore2 = team2.score + score2ToAdd;

    setTeam1(prev => ({ ...prev, score: newScore1 }));
    setTeam2(prev => ({ ...prev, score: newScore2 }));

    if (newScore1 >= settings.targetScore || newScore2 >= settings.targetScore) {
      setStatus(GameStatus.GAME_OVER);
    } else {
      setStatus(GameStatus.ROUND_END);
    }
  };

  const handleNextRound = () => {
    setStatus(GameStatus.PLAYING);
  };

  const handleRestart = () => {
    setStatus(GameStatus.SETUP);
    setCards([]);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
      {status === GameStatus.SETUP && (
        <SetupScreen onStart={handleStartGame} />
      )}

      {status === GameStatus.LOADING && (
        <div className="flex flex-col items-center animate-pulse">
           <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4"></div>
           <h2 className="text-xl font-semibold text-gray-700">Yapay Zeka kartları hazırlıyor...</h2>
           <p className="text-sm text-gray-500 mt-2">"{settings.theme}" teması için içerik üretiliyor</p>
        </div>
      )}

      {status === GameStatus.PLAYING && (
        <Gameplay
          teams={{ team1, team2 }}
          settings={settings}
          cards={cards}
          onRoundEnd={handleRoundEnd}
          onFetchMoreCards={() => fetchCards(settings.theme)}
          isFetchingCards={isFetching}
          onExitGame={handleRestart}
        />
      )}

      {(status === GameStatus.ROUND_END || status === GameStatus.GAME_OVER) && (
        <ScoreBoard
          teams={{ team1, team2 }}
          targetScore={settings.targetScore}
          onNextRound={handleNextRound}
          onRestart={handleRestart}
          onExitGame={handleRestart}
          isGameOver={status === GameStatus.GAME_OVER}
        />
      )}
      
      {/* Background decoration */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10 opacity-30">
          <div className="absolute top-10 left-10 w-64 h-64 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
          <div className="absolute top-10 right-10 w-64 h-64 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-64 h-64 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>
      
      <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default App;