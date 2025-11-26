import React, { useState } from 'react';
import { GameSettings, Team } from '../types';
import { Settings, Users, Clock, AlertOctagon, Target } from 'lucide-react';

interface SetupScreenProps {
  onStart: (team1Name: string, team2Name: string, settings: GameSettings) => void;
}

const SetupScreen: React.FC<SetupScreenProps> = ({ onStart }) => {
  const [team1, setTeam1] = useState('Mavi Takım');
  const [team2, setTeam2] = useState('Kırmızı Takım');
  const [duration, setDuration] = useState(60);
  const [passLimit, setPassLimit] = useState(3);
  const [targetScore, setTargetScore] = useState(20);
  const [theme, setTheme] = useState('Ofis Hayatı ve İş Dünyası');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStart(team1, team2, { roundDuration: duration, passLimit, targetScore, theme });
  };

  return (
    <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl overflow-hidden animate-fade-in">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-700 p-8 text-white text-center">
        <h1 className="text-4xl font-extrabold tracking-tight mb-2">Kurumsal Tabu AI</h1>
        <p className="opacity-90">Ekibinizi kurun, yasaklı kelimelere takılmadan anlatın!</p>
      </div>

      <form onSubmit={handleSubmit} className="p-8 space-y-8">
        {/* Team Names */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Users size={18} className="text-blue-600" />
              1. Takım İsmi
            </label>
            <input
              type="text"
              value={team1}
              onChange={(e) => setTeam1(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
              placeholder="Örn: Pazarlama Kaplanları"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Users size={18} className="text-red-600" />
              2. Takım İsmi
            </label>
            <input
              type="text"
              value={team2}
              onChange={(e) => setTeam2(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all outline-none"
              placeholder="Örn: Yazılım Ninjaları"
              required
            />
          </div>
        </div>

        <div className="h-px bg-gray-100"></div>

        {/* Settings */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Clock size={18} />
              Süre (Saniye)
            </label>
            <select
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
            >
              <option value={30}>30 Saniye</option>
              <option value={45}>45 Saniye</option>
              <option value={60}>60 Saniye</option>
              <option value={90}>90 Saniye</option>
              <option value={120}>120 Saniye</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700 flex items-center gap-2">
              <AlertOctagon size={18} />
              Pas Hakkı
            </label>
            <select
              value={passLimit}
              onChange={(e) => setPassLimit(Number(e.target.value))}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
            >
              <option value={0}>Yok</option>
              <option value={1}>1 Pas</option>
              <option value={2}>2 Pas</option>
              <option value={3}>3 Pas</option>
              <option value={5}>5 Pas</option>
              <option value={99}>Sınırsız</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Target size={18} />
              Hedef Puan
            </label>
            <input
              type="number"
              min="10"
              max="200"
              value={targetScore}
              onChange={(e) => setTargetScore(Number(e.target.value))}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          
           <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Settings size={18} />
              Kart Teması
            </label>
            <input
              type="text"
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
              placeholder="Örn: Teknoloji, 90'lar Pop"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg transform transition hover:-translate-y-1 hover:shadow-xl text-lg flex items-center justify-center gap-2"
        >
          Oyunu Başlat
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>
      </form>
    </div>
  );
};

export default SetupScreen;