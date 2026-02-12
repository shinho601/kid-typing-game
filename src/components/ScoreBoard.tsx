import React from 'react';
import type { GameScore } from '../types';

interface ScoreBoardProps {
  scores: GameScore[];
  onClose: () => void;
  onClearScores: () => void;
}

export const ScoreBoard: React.FC<ScoreBoardProps> = ({
  scores,
  onClose,
  onClearScores
}) => {
  // 점수 순으로 정렬
  const sortedScores = [...scores].sort((a, b) => b.score - a.score);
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

  return (
    <div className="scoreboard-overlay">
      <div className="scoreboard">
        <button className="close-btn" onClick={onClose}>✕</button>

        <h2>🏆 기록 보기</h2>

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
              </div>
              {topScores.map((score, index) => (
                <div key={score.id} className={`table-row ${index < 3 ? 'top-three' : ''}`}>
                  <span className="col-rank">{getMedal(index)}</span>
                  <span className="col-name">{score.playerName}</span>
                  <span className="col-score">{score.score}</span>
                  <span className="col-accuracy">{score.accuracy}%</span>
                  <span className="col-mode">{getModeLabel(score)}</span>
                  <span className="col-date">{formatDate(score.date)}</span>
                </div>
              ))}
            </div>

            <div className="scoreboard-footer">
              <p className="total-games">총 {scores.length}번의 게임 기록</p>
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
