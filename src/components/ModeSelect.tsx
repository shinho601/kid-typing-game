import React from 'react';
import type { Language, GameMode } from '../types';

interface ModeSelectProps {
  language: Language;
  onSelect: (mode: GameMode) => void;
  onBack: () => void;
}

export const ModeSelect: React.FC<ModeSelectProps> = ({
  language,
  onSelect,
  onBack
}) => {
  return (
    <div className="mode-select">
      <button className="back-btn" onClick={onBack}>
        ← 뒤로가기
      </button>

      <h2>
        {language === 'korean' ? '🇰🇷 한글' : '🇺🇸 영어'} 연습
      </h2>

      <p className="instruction">어떤 연습을 할까요?</p>

      <div className="mode-buttons">
        <button
          className="mode-btn letters"
          onClick={() => onSelect('letters')}
        >
          <span className="mode-icon">🔤</span>
          <span className="mode-name">글자 연습</span>
          <span className="mode-desc">
            {language === 'korean'
              ? '가, 나, 다... 한 글자씩 연습해요'
              : 'A, B, C... 한 글자씩 연습해요'}
          </span>
          <span className="difficulty-badge easy">쉬움</span>
        </button>

        <button
          className="mode-btn words"
          onClick={() => onSelect('words')}
        >
          <span className="mode-icon">📝</span>
          <span className="mode-name">단어 연습</span>
          <span className="mode-desc">
            {language === 'korean'
              ? '사과, 바나나... 단어를 타이핑해요'
              : 'cat, dog... 단어를 타이핑해요'}
          </span>
          <span className="difficulty-badge medium">보통</span>
        </button>
      </div>

      <div className="tip-box">
        <span className="tip-icon">💡</span>
        <span>
          처음이라면 <strong>글자 연습</strong>부터 시작해보세요!
        </span>
      </div>
    </div>
  );
};
