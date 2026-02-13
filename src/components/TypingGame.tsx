import React, { useState, useEffect, useCallback, useRef } from 'react';
import type { Language, GameMode, GameScore } from '../types';
import { Keyboard } from './Keyboard';
import {
  englishLetters,
  englishWords,
  koreanLetters,
  koreanWords,
  encouragements
} from '../data/gameData';
import { useSound } from '../hooks/useSound';

interface TypingGameProps {
  language: Language;
  mode: GameMode;
  playerName: string;
  onGameEnd: (score: GameScore) => void;
  onBack: () => void;
}

const GAME_DURATION = 60; // 60초
const TARGETS_COUNT = 10; // 연습할 문자/단어 개수

export const TypingGame: React.FC<TypingGameProps> = ({
  language,
  mode,
  playerName,
  onGameEnd,
  onBack
}) => {
  const [targets, setTargets] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [encouragement, setEncouragement] = useState('');
  const [showEncouragement, setShowEncouragement] = useState(false);
  const [isCorrectAnswer, setIsCorrectAnswer] = useState(false);
  const [pressedKey, setPressedKey] = useState('');
  const [combo, setCombo] = useState(0);

  const inputRef = useRef<HTMLInputElement>(null);
  const { playCorrectSound, playWrongSound, playSuccessSound } = useSound();

  // 문자/단어 목록 생성
  const generateTargets = useCallback(() => {
    let pool: string[];
    if (language === 'korean') {
      pool = mode === 'letters' ? koreanLetters : koreanWords;
    } else {
      pool = mode === 'letters' ? englishLetters : englishWords;
    }

    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, TARGETS_COUNT);
  }, [language, mode]);

  // 게임 시작
  const startGame = useCallback(() => {
    setTargets(generateTargets());
    setCurrentIndex(0);
    setUserInput('');
    setScore(0);
    setCorrectCount(0);
    setWrongCount(0);
    setTimeLeft(GAME_DURATION);
    setIsPlaying(true);
    setIsFinished(false);
    setCombo(0);
    inputRef.current?.focus();
  }, [generateTargets]);

  // 게임 종료
  const endGame = useCallback((finalScore?: number) => {
    setIsPlaying(false);
    setIsFinished(true);
    playSuccessSound();

    const totalAttempts = correctCount + wrongCount;
    const accuracy = totalAttempts > 0 ? Math.round((correctCount / totalAttempts) * 100) : 0;
    const scoreToSave = finalScore ?? score;

    const gameScore: GameScore = {
      id: Date.now().toString(),
      playerName,
      language,
      mode,
      score: scoreToSave,
      accuracy,
      correctCount,
      totalCount: totalAttempts,
      date: new Date().toISOString()
    };

    onGameEnd(gameScore);
  }, [correctCount, wrongCount, score, playerName, language, mode, onGameEnd, playSuccessSound]);

  // 타이머 (아린이면 실제로는 2배 느리게)
  const timerInterval = playerName === '아린' ? 2000 : 1000;

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          endGame();
          return 0;
        }
        return prev - 1;
      });
    }, timerInterval);

    return () => clearInterval(timer);
  }, [isPlaying, endGame, timerInterval]);

  // 격려 메시지 표시
  const showEncouragementMessage = useCallback((isCorrect: boolean) => {
    const messages = isCorrect ? encouragements.correct : encouragements.wrong;
    const message = messages[Math.floor(Math.random() * messages.length)];
    setEncouragement(message);
    setIsCorrectAnswer(isCorrect);
    setShowEncouragement(true);
    setTimeout(() => setShowEncouragement(false), 1000);
  }, []);

  // 정답 확인
  const checkAnswer = useCallback(() => {
    const currentTarget = targets[currentIndex];
    // 한글 유니코드 정규화 (NFC) 적용 - macOS NFD 입력 호환
    const normalizedInput = userInput.normalize('NFC').toLowerCase();
    const normalizedTarget = currentTarget.normalize('NFC').toLowerCase();
    const isCorrect = normalizedInput === normalizedTarget;

    if (isCorrect) {
      playCorrectSound();
      const comboBonus = Math.floor(combo / 3) * 10;
      const newScore = score + 100 + comboBonus;
      setScore(newScore);
      setCorrectCount((prev) => prev + 1);
      setCombo((prev) => prev + 1);
      showEncouragementMessage(true);

      // 다음 문제로
      if (currentIndex < targets.length - 1) {
        setCurrentIndex((prev) => prev + 1);
      } else {
        // 모든 문제 완료 - 최종 점수 전달
        endGame(newScore);
      }
    } else {
      playWrongSound();
      setWrongCount((prev) => prev + 1);
      setCombo(0);
      showEncouragementMessage(false);
    }

    setUserInput('');
  }, [
    targets,
    currentIndex,
    userInput,
    score,
    combo,
    playCorrectSound,
    playWrongSound,
    showEncouragementMessage,
    endGame
  ]);

  // 키 입력 처리
  const handleKeyDown = (e: React.KeyboardEvent) => {
    setPressedKey(e.key);
    setTimeout(() => setPressedKey(''), 100);

    // 한글 조합 중이면 Enter 무시 (조합 완료 후 처리)
    if (e.nativeEvent.isComposing) return;

    if (e.key === 'Enter' && userInput) {
      checkAnswer();
    }
  };

  // 현재 타겟의 첫 글자 (하이라이트용)
  const getHighlightKey = () => {
    if (!isPlaying || !targets[currentIndex]) return '';
    const target = targets[currentIndex];
    const nextCharIndex = userInput.length;
    return target[nextCharIndex] || '';
  };

  // 게임 시작 전 화면
  if (!isPlaying && !isFinished) {
    return (
      <div className="game-container">
        <button className="back-btn" onClick={onBack}>
          ← 뒤로가기
        </button>

        <div className="game-ready">
          <h2>🎮 게임 준비!</h2>
          <div className="game-info">
            <p>
              <strong>{playerName}</strong>님, 준비되셨나요?
            </p>
            <p>
              {language === 'korean' ? '🇰🇷 한글' : '🇺🇸 영어'}{' '}
              {mode === 'letters' ? '글자' : '단어'} 연습
            </p>
            <p>⏱️ 제한 시간: {GAME_DURATION}초</p>
            <p>📝 문제 수: {TARGETS_COUNT}개</p>
          </div>

          <div className="tips">
            <h3>💡 게임 방법</h3>
            <ul>
              <li>화면에 나오는 {mode === 'letters' ? '글자' : '단어'}를 보고 타이핑하세요</li>
              <li>Enter 키를 눌러 정답을 확인해요</li>
              <li>키보드에서 노란색으로 빛나는 키를 눌러보세요</li>
              <li>연속으로 맞추면 콤보 보너스!</li>
            </ul>
          </div>

          <button className="start-btn" onClick={startGame}>
            🚀 시작하기!
          </button>
        </div>
      </div>
    );
  }

  // 게임 종료 화면
  if (isFinished) {
    const totalAttempts = correctCount + wrongCount;
    const accuracy = totalAttempts > 0 ? Math.round((correctCount / totalAttempts) * 100) : 0;

    return (
      <div className="game-container">
        <div className="game-result">
          <h2>🎉 게임 끝!</h2>
          <div className="result-card">
            <p className="player-name">{playerName}님의 결과</p>
            <div className="score-display">
              <span className="score-label">점수</span>
              <span className="score-value">{score}</span>
            </div>
            <div className="stats">
              <div className="stat">
                <span className="stat-icon">✅</span>
                <span className="stat-value">{correctCount}</span>
                <span className="stat-label">맞춤</span>
              </div>
              <div className="stat">
                <span className="stat-icon">❌</span>
                <span className="stat-value">{wrongCount}</span>
                <span className="stat-label">틀림</span>
              </div>
              <div className="stat">
                <span className="stat-icon">🎯</span>
                <span className="stat-value">{accuracy}%</span>
                <span className="stat-label">정확도</span>
              </div>
            </div>
          </div>

          <p className="end-encouragement">
            {encouragements.gameEnd[Math.floor(Math.random() * encouragements.gameEnd.length)]}
          </p>

          <div className="result-buttons">
            <button className="retry-btn" onClick={startGame}>
              🔄 다시 하기
            </button>
            <button className="back-btn-result" onClick={onBack}>
              🏠 처음으로
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 게임 진행 화면
  return (
    <div className="game-container">
      {/* 상단 정보 바 */}
      <div className="game-header">
        <div className="header-item time">
          <span className="header-icon">⏱️</span>
          <span className={`header-value ${timeLeft <= 10 ? 'warning' : ''}`}>
            {timeLeft}초
          </span>
        </div>
        <div className="header-item score">
          <span className="header-icon">⭐</span>
          <span className="header-value">{score}점</span>
        </div>
        <div className="header-item progress">
          <span className="header-icon">📝</span>
          <span className="header-value">
            {currentIndex + 1} / {targets.length}
          </span>
        </div>
        {combo >= 3 && (
          <div className="header-item combo">
            <span className="header-icon">🔥</span>
            <span className="header-value">{combo} 콤보!</span>
          </div>
        )}
      </div>

      {/* 타이핑 영역 */}
      <div className="typing-area">
        <div className="target-display">
          <span className="target-label">타이핑하세요:</span>
          <span className="target-text">{targets[currentIndex]}</span>
        </div>

        <div className="input-container">
          <input
            ref={inputRef}
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="typing-input"
            placeholder="여기에 입력하세요..."
            autoFocus
            autoComplete="off"
            autoCapitalize="off"
          />
          <button className="submit-btn" onClick={checkAnswer} disabled={!userInput}>
            확인 ↵
          </button>
        </div>

        {/* 격려 메시지 */}
        {showEncouragement && (
          <div className={`encouragement ${isCorrectAnswer ? 'correct' : 'wrong'}`}>
            {encouragement}
          </div>
        )}
      </div>

      {/* 키보드 */}
      <Keyboard
        language={language}
        highlightKey={getHighlightKey()}
        pressedKey={pressedKey}
      />
    </div>
  );
};
