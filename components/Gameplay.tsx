import React, { useState, useEffect, useCallback, useRef } from 'react';
import { TabooCard, Team, GameSettings, TurnState } from '../types';
import { Check, X, SkipForward, Pause, Play, AlertCircle, Clock, Target, AlertOctagon, Settings, Home } from 'lucide-react';
import GameCard from './GameCard';

interface GameplayProps {
  teams: { team1: Team; team2: Team };
  settings: GameSettings;
  cards: TabooCard[];
  onRoundEnd: (score1: number, score2: number) => void;
  onFetchMoreCards: () => void;
  isFetchingCards: boolean;
  onExitGame: () => void;
}

const Gameplay: React.FC<GameplayProps> = ({
  teams,
  settings,
  cards,
  onRoundEnd,
  onFetchMoreCards,
  isFetchingCards,
  onExitGame
}) => {
  const [currentTeamId, setCurrentTeamId] = useState<1 | 2>(1);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(settings.roundDuration);
  const [isActive, setIsActive] = useState(false);
  const [passesUsed, setPassesUsed] = useState(0);
  const [scoreBuffer, setScoreBuffer] = useState(0); // Points earned in this turn
  const [showReadyScreen, setShowReadyScreen] = useState(true);

  // Audio refs (could be added later, placeholders for logic)
  // const correctSound = useRef(new Audio('/correct.mp3'));
  
  const currentTeam = currentTeamId === 1 ? teams.team1 : teams.team2;
  const currentCard = cards[currentCardIndex];

  // Timer logic
  useEffect(() => {
    let interval: any = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      handleTurnEnd();
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  // Fetch more cards if running low
  useEffect(() => {
    if (cards.length - currentCardIndex < 5 && !isFetchingCards) {
      onFetchMoreCards();
    }
  }, [currentCardIndex, cards.length, isFetchingCards, onFetchMoreCards]);

  const handleStartTurn = () => {
    setShowReadyScreen(false);
    setIsActive(true);
  };

  const handleTurnEnd = () => {
    // Add buffer score to team total via parent callback logic
    // But since we lift state up, we pass the *delta* or just call parent to finish round
    // Here we will just calculate totals and switch team in parent or local state
    
    // For this simple version, we finish the "round" (turn) and pass control back to parent
    // to swap teams and show score.
    onRoundEnd(
      currentTeamId === 1 ? scoreBuffer : 0, 
      currentTeamId === 2 ? scoreBuffer : 0
    );
  };

  const nextCard = useCallback(() => {
    setCurrentCardIndex((prev) => (prev + 1) % cards.length);
  }, [cards.length]);

  const handleCorrect = () => {
    setScoreBuffer((prev) => prev + 1);
    nextCard();
  };

  const handleTaboo = () => {
    setScoreBuffer((prev) => Math.max(0, prev - 1)); // Losing point for taboo? Or just 0. Standard Taboo is often -1 or just skip. Let's do -1 but min 0 for now to be kind, or allow negative. Usually -1.
    // Let's stick to -1 allowed.
    setScoreBuffer(prev => prev - 1);
    nextCard();
  };

  const handlePass = () => {
    if (settings.passLimit !== 99 && passesUsed >= settings.passLimit) return;
    setPassesUsed((prev) => prev + 1);
    nextCard();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleExitClick = () => {
    if (window.confirm("Oyundan çıkıp ana menüye dönmek istediğinize emin misiniz?")) {
      onExitGame();
    }
  };

  // Intermediate "Ready" screen between turns
  if (showReadyScreen) {
    return (
      <div className="flex flex-col items-center justify-center h-full w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8 text-center animate-fade-in relative">
        <button
           onClick={handleExitClick}
           className="absolute top-4 left-4 p-2 bg-gray-100 rounded-full hover:bg-gray-200 text-gray-600 transition"
           title="Ana Menüye Dön"
        >
           <Home size={20} />
        </button>

        <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-6 text-4xl font-bold text-white shadow-lg ${currentTeamId === 1 ? 'bg-blue-600' : 'bg-red-600'}`}>
          {currentTeamId}
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Sıra {currentTeam.name}'da!</h2>
        <p className="text-gray-500 mb-8">Anlatıcı hazır olduğunda başla butonuna basın.</p>
        
        <div className="grid grid-cols-2 gap-4 w-full max-w-sm mb-8 text-left bg-gray-50 p-4 rounded-lg">
           <div className="text-sm text-gray-500">Süre:</div>
           <div className="font-bold text-gray-800">{settings.roundDuration} Saniye</div>
           <div className="text-sm text-gray-500">Pas Hakkı:</div>
           <div className="font-bold text-gray-800">{settings.passLimit === 99 ? 'Sınırsız' : settings.passLimit}</div>
           <div className="text-sm text-gray-500">Mevcut Puan:</div>
           <div className="font-bold text-gray-800">{currentTeam.score}</div>
        </div>

        <button
          onClick={handleStartTurn}
          className={`px-10 py-4 rounded-xl text-xl font-bold text-white shadow-lg transition transform hover:-translate-y-1 ${currentTeamId === 1 ? 'bg-blue-600 hover:bg-blue-700' : 'bg-red-600 hover:bg-red-700'}`}
        >
          TURU BAŞLAT
        </button>
      </div>
    );
  }

  // Active Game UI
  return (
    <div className="flex flex-col items-center w-full max-w-4xl mx-auto h-full">
      {/* Top Bar: Timer and Score Buffer */}
      <div className="w-full flex justify-between items-center mb-2 px-4 pt-4">
         <div className="flex items-center gap-3">
             <button
                onClick={handleExitClick}
                className="p-2 bg-white rounded-lg shadow-sm text-gray-600 hover:bg-gray-100 hover:text-red-600 transition-colors"
                title="Ana Menüye Dön"
             >
                <Home size={20} />
             </button>
             <div className={`px-4 py-2 rounded-lg font-bold text-white shadow-md ${currentTeamId === 1 ? 'bg-blue-600' : 'bg-red-600'}`}>
               {currentTeam.name}
             </div>
         </div>
         
         <div className={`text-4xl font-mono font-bold ${timeLeft <= 10 ? 'text-red-600 animate-pulse' : 'text-gray-800'}`}>
           {formatTime(timeLeft)}
         </div>

         <div className="flex flex-col items-end">
           <span className="text-xs text-gray-500 font-bold uppercase">Bu Tur</span>
           <span className={`text-2xl font-bold ${scoreBuffer > 0 ? 'text-green-600' : scoreBuffer < 0 ? 'text-red-600' : 'text-gray-800'}`}>
             {scoreBuffer > 0 ? '+' : ''}{scoreBuffer}
           </span>
         </div>
      </div>

      {/* Rules Info Bar */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 px-4 mb-4 w-full">
         <div className="flex items-center gap-1.5 bg-white/70 px-3 py-1 rounded-full shadow-sm backdrop-blur-md border border-gray-200">
            <Clock size={14} className="text-indigo-500" />
            <span className="text-xs sm:text-sm font-semibold text-gray-700">{settings.roundDuration}sn</span>
         </div>
         <div className="flex items-center gap-1.5 bg-white/70 px-3 py-1 rounded-full shadow-sm backdrop-blur-md border border-gray-200">
            <AlertOctagon size={14} className="text-orange-500" />
            <span className="text-xs sm:text-sm font-semibold text-gray-700">{settings.passLimit === 99 ? '∞ Pas' : `${settings.passLimit} Pas`}</span>
         </div>
         <div className="flex items-center gap-1.5 bg-white/70 px-3 py-1 rounded-full shadow-sm backdrop-blur-md border border-gray-200">
            <Target size={14} className="text-green-600" />
            <span className="text-xs sm:text-sm font-semibold text-gray-700">Hedef: {settings.targetScore}</span>
         </div>
         <div className="flex items-center gap-1.5 bg-white/70 px-3 py-1 rounded-full shadow-sm backdrop-blur-md border border-gray-200 max-w-[150px] sm:max-w-[200px]">
            <Settings size={14} className="text-gray-500 shrink-0" />
            <span className="text-xs sm:text-sm font-medium text-gray-700 truncate" title={settings.theme}>{settings.theme}</span>
         </div>
      </div>

      {/* Main Card Area */}
      <div className="flex-1 flex items-center justify-center w-full mb-8 relative px-4">
        {isFetchingCards && cards.length === 0 ? (
           <div className="flex flex-col items-center gap-2">
             <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
             <span className="text-indigo-600 font-medium">Kartlar Hazırlanıyor...</span>
           </div>
        ) : !currentCard ? (
          <div className="text-gray-500">Kartlar bitti!</div>
        ) : (
          <GameCard card={currentCard} isVisible={isActive} />
        )}
      </div>

      {/* Controls */}
      <div className="w-full grid grid-cols-3 gap-2 sm:gap-4 px-4 pb-4 sm:pb-6">
         {/* Taboo Button */}
         <button 
           onClick={handleTaboo}
           disabled={!isActive}
           className="flex flex-col items-center justify-center bg-red-100 hover:bg-red-200 active:bg-red-300 text-red-600 p-4 sm:p-6 rounded-2xl transition-colors border-2 border-red-200"
         >
           <X size={32} strokeWidth={3} className="sm:w-10 sm:h-10" />
           <span className="font-bold mt-1 sm:mt-2 text-sm sm:text-base">TABU</span>
           <span className="text-xs opacity-70">-1 Puan</span>
         </button>

         {/* Pass Button */}
         <button 
           onClick={handlePass}
           disabled={!isActive || (settings.passLimit !== 99 && passesUsed >= settings.passLimit)}
           className={`flex flex-col items-center justify-center p-4 sm:p-6 rounded-2xl transition-colors border-2 ${
             (settings.passLimit !== 99 && passesUsed >= settings.passLimit) 
             ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
             : 'bg-yellow-100 hover:bg-yellow-200 active:bg-yellow-300 text-yellow-600 border-yellow-200'
           }`}
         >
           <SkipForward size={32} strokeWidth={3} className="sm:w-10 sm:h-10" />
           <span className="font-bold mt-1 sm:mt-2 text-sm sm:text-base">PAS</span>
           <span className="text-xs opacity-70">
             {settings.passLimit === 99 ? '∞' : `${settings.passLimit - passesUsed} Kaldı`}
           </span>
         </button>

         {/* Correct Button */}
         <button 
           onClick={handleCorrect}
           disabled={!isActive}
           className="flex flex-col items-center justify-center bg-green-100 hover:bg-green-200 active:bg-green-300 text-green-600 p-4 sm:p-6 rounded-2xl transition-colors border-2 border-green-200"
         >
           <Check size={32} strokeWidth={3} className="sm:w-10 sm:h-10" />
           <span className="font-bold mt-1 sm:mt-2 text-sm sm:text-base">DOĞRU</span>
           <span className="text-xs opacity-70">+1 Puan</span>
         </button>
      </div>

      {/* Pause/Resume (Optional, kept simple for now) */}
      <button 
        onClick={() => setIsActive(!isActive)}
        className="mb-4 text-gray-400 hover:text-gray-600 flex items-center gap-2 text-sm"
      >
        {isActive ? <Pause size={16}/> : <Play size={16}/>}
        {isActive ? 'Durdur' : 'Devam Et'}
      </button>
    </div>
  );
};

export default Gameplay;