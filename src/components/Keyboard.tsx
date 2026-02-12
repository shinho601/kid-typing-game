import React from 'react';
import type { Language } from '../types';
import { englishKeyboardLayout, koreanKeyboardLayout, fingerColors, keyFingerMap } from '../data/gameData';

interface KeyboardProps {
  language: Language;
  highlightKey?: string;
  pressedKey?: string;
}

export const Keyboard: React.FC<KeyboardProps> = ({ language, highlightKey, pressedKey }) => {
  const layout = language === 'english' ? englishKeyboardLayout : koreanKeyboardLayout;

  const getKeyStyle = (key: string) => {
    const finger = keyFingerMap[key.toLowerCase()] || 'left-pinky';
    const baseColor = fingerColors[finger];

    const isHighlighted = highlightKey?.toLowerCase() === key.toLowerCase();
    const isPressed = pressedKey?.toLowerCase() === key.toLowerCase();

    return {
      backgroundColor: isHighlighted ? '#FFD700' : baseColor,
      transform: isPressed ? 'scale(0.95)' : isHighlighted ? 'scale(1.1)' : 'scale(1)',
      boxShadow: isHighlighted
        ? '0 0 20px rgba(255, 215, 0, 0.8), 0 4px 8px rgba(0,0,0,0.2)'
        : '0 4px 8px rgba(0,0,0,0.1)',
      border: isHighlighted ? '3px solid #FF6B6B' : '2px solid rgba(0,0,0,0.1)',
      animation: isHighlighted ? 'pulse 0.5s ease-in-out infinite' : 'none'
    };
  };

  return (
    <div className="keyboard-container">
      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1.1); }
          50% { transform: scale(1.15); }
        }
      `}</style>

      {/* 손가락 가이드 */}
      <div className="finger-guide">
        <div className="finger-legend">
          <span style={{ background: fingerColors['left-pinky'] }}>왼새끼</span>
          <span style={{ background: fingerColors['left-ring'] }}>왼약지</span>
          <span style={{ background: fingerColors['left-middle'] }}>왼중지</span>
          <span style={{ background: fingerColors['left-index'] }}>왼검지</span>
          <span style={{ background: fingerColors['right-index'] }}>오른검지</span>
          <span style={{ background: fingerColors['right-middle'] }}>오른중지</span>
          <span style={{ background: fingerColors['right-ring'] }}>오른약지</span>
          <span style={{ background: fingerColors['right-pinky'] }}>오른새끼</span>
        </div>
      </div>

      {/* 키보드 */}
      <div className="keyboard">
        {layout.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className="keyboard-row"
            style={{
              marginLeft: rowIndex === 1 ? '25px' : rowIndex === 2 ? '50px' : '0'
            }}
          >
            {row.map((key) => (
              <div
                key={key}
                className="key"
                style={getKeyStyle(key)}
              >
                {key.toUpperCase()}
              </div>
            ))}
          </div>
        ))}
        {/* 스페이스 바 */}
        <div className="keyboard-row" style={{ justifyContent: 'center' }}>
          <div
            className="key space-key"
            style={{
              ...getKeyStyle(' '),
              width: '300px',
              backgroundColor: '#E8E8E8'
            }}
          >
            스페이스
          </div>
        </div>
      </div>
    </div>
  );
};
