export interface TabooCard {
  word: string;
  forbidden: string[];
}

export interface Team {
  id: 1 | 2;
  name: string;
  score: number;
  color: string;
}

export enum GameStatus {
  SETUP = 'SETUP',
  LOADING = 'LOADING',
  PLAYING = 'PLAYING',
  ROUND_END = 'ROUND_END',
  GAME_OVER = 'GAME_OVER',
}

export interface GameSettings {
  roundDuration: number; // in seconds
  passLimit: number;
  targetScore: number;
  theme: string;
}

export interface TurnState {
  currentTeamId: 1 | 2;
  timeLeft: number;
  passesUsed: number;
  cardsPlayed: number;
}
