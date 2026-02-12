import React from 'react';
import type { Language } from '../types';

interface LanguageSelectProps {
  onSelect: (language: Language) => void;
  playerName: string;
  onNameChange: (name: string) => void;
}

export const LanguageSelect: React.FC<LanguageSelectProps> = ({
  onSelect,
  playerName,
  onNameChange
}) => {
  return (
    <div className="language-select">
      <div className="welcome-title">
        <span className="emoji">⌨️</span>
        <h1>타이핑 게임</h1>
        <span className="emoji">🎮</span>
      </div>

      <div className="name-input-section">
        <label htmlFor="playerName">이름을 알려주세요!</label>
        <input
          id="playerName"
          type="text"
          value={playerName}
          onChange={(e) => onNameChange(e.target.value)}
          placeholder="예: 아린"
          maxLength={10}
          className="name-input"
        />
      </div>

      <p className="instruction">어떤 언어로 연습할까요?</p>

      <div className="language-buttons">
        <button
          className="language-btn korean"
          onClick={() => onSelect('korean')}
          disabled={!playerName.trim()}
        >
          <span className="flag">🇰🇷</span>
          <span className="lang-name">한글</span>
          <span className="lang-desc">가나다라...</span>
        </button>

        <button
          className="language-btn english"
          onClick={() => onSelect('english')}
          disabled={!playerName.trim()}
        >
          <span className="flag">🇺🇸</span>
          <span className="lang-name">영어</span>
          <span className="lang-desc">ABCD...</span>
        </button>
      </div>

      {!playerName.trim() && (
        <p className="hint">먼저 이름을 입력해주세요! 👆</p>
      )}

      <div className="decorations">
        <span className="decoration">⭐</span>
        <span className="decoration">🌈</span>
        <span className="decoration">💖</span>
        <span className="decoration">✨</span>
      </div>
    </div>
  );
};
