export type Language = 'korean' | 'english';
export type GameMode = 'letters' | 'words';
export type Difficulty = 'easy' | 'medium' | 'hard';

export interface GameScore {
  id: string;
  playerName: string;
  language: Language;
  mode: GameMode;
  score: number;
  accuracy: number;
  correctCount: number;
  totalCount: number;
  date: string;
}

export interface GameState {
  currentTarget: string;
  userInput: string;
  score: number;
  correctCount: number;
  wrongCount: number;
  totalAttempts: number;
  isPlaying: boolean;
  timeLeft: number;
}

export interface KeyboardKey {
  key: string;
  label: string;
  finger: 'pinky' | 'ring' | 'middle' | 'index' | 'thumb';
  hand: 'left' | 'right';
  row: number;
  width?: number;
}
