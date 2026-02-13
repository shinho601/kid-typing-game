import { useState } from 'react';
import type { Language, GameMode, GameScore } from './types';
import { LanguageSelect } from './components/LanguageSelect';
import { ModeSelect } from './components/ModeSelect';
import { TypingGame } from './components/TypingGame';
import { ScoreBoard } from './components/ScoreBoard';
import { useLocalStorage } from './hooks/useLocalStorage';
import './App.css';

type Screen = 'language' | 'mode' | 'game' | 'scoreboard';

function App() {
  const [screen, setScreen] = useState<Screen>('language');
  const [language, setLanguage] = useState<Language>('korean');
  const [mode, setMode] = useState<GameMode>('letters');
  const [playerName, setPlayerName] = useLocalStorage('playerName', '');
  const [scores, setScores] = useLocalStorage<GameScore[]>('typingGameScores', []);
  const [showScoreboard, setShowScoreboard] = useState(false);

  const handleLanguageSelect = (lang: Language) => {
    setLanguage(lang);
    setScreen('mode');
  };

  const handleModeSelect = (gameMode: GameMode) => {
    setMode(gameMode);
    setScreen('game');
  };

  const handleGameEnd = (score: GameScore) => {
    setScores((prev) => [...prev, score]);
  };

  const handleBackToLanguage = () => {
    setScreen('language');
  };

  const handleBackToMode = () => {
    setScreen('mode');
  };

  const handleClearScores = () => {
    if (window.confirm('정말로 모든 기록을 지울까요?')) {
      setScores([]);
    }
  };

  const handleDeleteScore = (id: string) => {
    setScores((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div className="app">
      {/* 배경 장식 */}
      <div className="background-decorations">
        <div className="floating-emoji e1">⭐</div>
        <div className="floating-emoji e2">🌈</div>
        <div className="floating-emoji e3">💖</div>
        <div className="floating-emoji e4">✨</div>
        <div className="floating-emoji e5">🎮</div>
        <div className="floating-emoji e6">⌨️</div>
      </div>

      {/* 점수판 버튼 */}
      {screen === 'language' && (
        <button
          className="scoreboard-btn"
          onClick={() => setShowScoreboard(true)}
        >
          🏆 기록 보기
        </button>
      )}

      {/* 메인 컨텐츠 */}
      <main className="main-content">
        {screen === 'language' && (
          <LanguageSelect
            onSelect={handleLanguageSelect}
            playerName={playerName}
            onNameChange={setPlayerName}
          />
        )}

        {screen === 'mode' && (
          <ModeSelect
            language={language}
            onSelect={handleModeSelect}
            onBack={handleBackToLanguage}
          />
        )}

        {screen === 'game' && (
          <TypingGame
            language={language}
            mode={mode}
            playerName={playerName}
            onGameEnd={handleGameEnd}
            onBack={handleBackToMode}
          />
        )}
      </main>

      {/* 점수판 모달 */}
      {showScoreboard && (
        <ScoreBoard
          scores={scores}
          onClose={() => setShowScoreboard(false)}
          onClearScores={handleClearScores}
          onDeleteScore={handleDeleteScore}
        />
      )}

      {/* 푸터 */}
      <footer className="app-footer">
        <p>Made with 💖 for 아린</p>
      </footer>
    </div>
  );
}

export default App;
