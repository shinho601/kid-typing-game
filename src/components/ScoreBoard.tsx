import React, { useState } from 'react';
import type { GameScore, Language, GameMode } from '../types';

interface ScoreBoardProps {
  scores: GameScore[];
  onClose: () => void;
  onClearScores: () => void;
  onDeleteScore: (id: string) => void;
}

type CategoryKey = 'all' | 'korean-letters' | 'korean-words' | 'english-letters' | 'english-words';

interface Category {
  key: CategoryKey;
  label: string;
  language?: Language;
  mode?: GameMode;
}

const categories: Category[] = [
  { key: 'all', label: '전체' },
  { key: 'korean-letters', label: '한글 글자', language: 'korean', mode: 'letters' },
  { key: 'korean-words', label: '한글 단어', language: 'korean', mode: 'words' },
  { key: 'english-letters', label: '영어 글자', language: 'english', mode: 'letters' },
  { key: 'english-words', label: '영어 단어', language: 'english', mode: 'words' },
];

export const ScoreBoard: React.FC<ScoreBoardProps> = ({
  scores,
  onClose,
  onClearScores,
  onDeleteScore
}) => {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('all');

  const filteredScores = activeCategory === 'all'
    ? scores
    : scores.filter((s) => {
        const cat = categories.find((c) => c.key === activeCategory)!;
        return s.language === cat.language && s.mode === cat.mode;
      });

  // 점수 순으로 정렬
  const sortedScores = [...filteredScores].sort((a, b) => b.score - a.score);
  const topScores = sortedScores.slice(0, 10);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getModeLabel = (score: GameScore) => {
    const lang = score.language === 'korean' ? '한글' : '영어';
    const mode = score.mode === 'letters' ? '글자' : '단어';
    return `${lang} ${mode}`;
  };

  const getMedal = (index: number) => {
    switch (index) {
      case 0: return '🥇';
      case 1: return '🥈';
      case 2: return '🥉';
      default: return `${index + 1}`;
    }
  };

  const handleDeleteScore = (id: string) => {
    if (window.confirm('이 기록을 삭제할까요?')) {
      onDeleteScore(id);
    }
  };

  return (
    <div className="scoreboard-overlay">
      <div className="scoreboard">
        <button className="close-btn" onClick={onClose}>✕</button>

        <h2>🏆 기록 보기</h2>

        {/* 카테고리 탭 */}
        <div className="category-tabs">
          {categories.map((cat) => (
            <button
              key={cat.key}
              className={`category-tab ${activeCategory === cat.key ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.key)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {topScores.length === 0 ? (
          <div className="no-scores">
            <span className="no-scores-icon">📝</span>
            <p>아직 기록이 없어요!</p>
            <p>게임을 시작해서 첫 기록을 세워보세요!</p>
          </div>
        ) : (
          <>
            <div className="scores-table">
              <div className="table-header">
                <span className="col-rank">순위</span>
                <span className="col-name">이름</span>
                <span className="col-score">점수</span>
                <span className="col-accuracy">정확도</span>
                <span className="col-mode">모드</span>
                <span className="col-date">날짜</span>
                <span className="col-delete"></span>
              </div>
              {topScores.map((score, index) => (
                <div key={score.id} className={`table-row ${index < 3 ? 'top-three' : ''}`}>
                  <span className="col-rank">{getMedal(index)}</span>
                  <span className="col-name">{score.playerName}</span>
                  <span className="col-score">{score.score}</span>
                  <span className="col-accuracy">{score.accuracy}%</span>
                  <span className="col-mode">{getModeLabel(score)}</span>
                  <span className="col-date">{formatDate(score.date)}</span>
                  <span className="col-delete">
                    <button
                      className="delete-score-btn"
                      onClick={() => handleDeleteScore(score.id)}
                      title="삭제"
                    >
                      ✕
                    </button>
                  </span>
                </div>
              ))}
            </div>

            <div className="scoreboard-footer">
              <p className="total-games">총 {filteredScores.length}번의 게임 기록</p>
              <button className="clear-btn" onClick={onClearScores}>
                🗑️ 기록 지우기
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
