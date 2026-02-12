# Architecture

이 문서는 Kid Typing Game의 소스코드 구조와 각 파일의 역할을 설명합니다.

## 디렉토리 구조

```
src/
├── components/           # React 컴포넌트
├── data/                 # 정적 게임 데이터
├── hooks/                # 커스텀 React 훅
├── types.ts              # TypeScript 타입 정의
├── App.tsx               # 메인 앱 컴포넌트
├── App.css               # 전역 스타일
├── main.tsx              # 앱 엔트리포인트
└── index.css             # 기본 CSS 리셋
```

---

## 핵심 파일

### `src/types.ts`

게임에서 사용하는 TypeScript 타입을 정의합니다.

```typescript
// 언어 타입
type Language = 'korean' | 'english';

// 게임 모드
type GameMode = 'letters' | 'words';

// 게임 점수 기록
interface GameScore {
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
```

### `src/App.tsx`

메인 앱 컴포넌트입니다. 화면 전환과 전역 상태를 관리합니다.

**주요 기능:**
- 화면 상태 관리 (`language` | `mode` | `game`)
- 플레이어 이름 저장 (localStorage)
- 점수 기록 관리
- 점수판 모달 표시

**상태 흐름:**
```
LanguageSelect → ModeSelect → TypingGame
       ↑              ↑            ↓
       └──────────────┴────────────┘
                  (뒤로가기)
```

---

## 컴포넌트

### `src/components/LanguageSelect.tsx`

첫 화면으로, 플레이어 이름 입력과 언어 선택을 담당합니다.

**Props:**
- `onSelect(language)`: 언어 선택 시 호출
- `playerName`: 현재 플레이어 이름
- `onNameChange(name)`: 이름 변경 시 호출

**특징:**
- 이름을 입력해야 언어 선택 버튼 활성화
- 한글/영어 버튼에 국기 이모지 표시

### `src/components/ModeSelect.tsx`

게임 모드를 선택하는 화면입니다.

**Props:**
- `language`: 선택된 언어
- `onSelect(mode)`: 모드 선택 시 호출
- `onBack()`: 뒤로가기

**모드:**
- **글자 연습**: 한 글자씩 연습 (쉬움)
- **단어 연습**: 단어 타이핑 (보통)

### `src/components/TypingGame.tsx`

메인 게임 로직을 담당하는 핵심 컴포넌트입니다.

**Props:**
- `language`: 선택된 언어
- `mode`: 선택된 모드
- `playerName`: 플레이어 이름
- `onGameEnd(score)`: 게임 종료 시 호출
- `onBack()`: 뒤로가기

**게임 흐름:**
1. 게임 준비 화면 (규칙 설명)
2. 시작 버튼 클릭
3. 60초 동안 타이핑
4. 결과 화면

**주요 로직:**

```typescript
// 정답 확인 (한글 유니코드 정규화 적용)
const normalizedInput = userInput.normalize('NFC').toLowerCase();
const normalizedTarget = currentTarget.normalize('NFC').toLowerCase();
const isCorrect = normalizedInput === normalizedTarget;

// 한글 IME 조합 중 Enter 무시
if (e.nativeEvent.isComposing) return;
```

**상태:**
- `targets`: 연습할 글자/단어 배열
- `currentIndex`: 현재 문제 인덱스
- `userInput`: 사용자 입력값
- `score`: 현재 점수
- `combo`: 연속 정답 횟수
- `timeLeft`: 남은 시간

### `src/components/Keyboard.tsx`

가상 키보드를 표시하는 컴포넌트입니다.

**Props:**
- `language`: 현재 언어 (한글/영어 키보드 레이아웃)
- `highlightKey`: 하이라이트할 키
- `pressedKey`: 현재 눌린 키

**특징:**
- 손가락별 색상 구분 (홈 포지션 기준)
- 누를 키 노란색 하이라이트 + 펄스 애니메이션
- 한글/영어 키보드 레이아웃 자동 전환

### `src/components/ScoreBoard.tsx`

점수 기록을 보여주는 모달 컴포넌트입니다.

**Props:**
- `scores`: 점수 기록 배열
- `onClose()`: 닫기
- `onClearScores()`: 기록 초기화

**특징:**
- 점수순 정렬
- 상위 3개 금/은/동 메달 표시
- 모드별 필터링
- 기록 삭제 기능

---

## 데이터

### `src/data/gameData.ts`

게임에서 사용하는 정적 데이터를 정의합니다.

**포함 데이터:**
- `englishLetters`: 영어 알파벳 (a-z)
- `englishWords`: 영어 쉬운 단어 40개
- `koreanLetters`: 한글 기본 글자 (가, 나, 다...)
- `koreanWords`: 한글 쉬운 단어 40개
- `encouragements`: 격려 메시지 (정답/오답/게임종료)
- `englishKeyboardLayout`: 영어 키보드 배열
- `koreanKeyboardLayout`: 한글 키보드 배열
- `fingerColors`: 손가락별 색상
- `keyFingerMap`: 키-손가락 매핑

---

## 커스텀 훅

### `src/hooks/useLocalStorage.ts`

localStorage와 동기화되는 React 상태를 제공합니다.

```typescript
const [value, setValue] = useLocalStorage<T>(key, initialValue);
```

**특징:**
- 초기 로드 시 localStorage에서 값 복원
- 값 변경 시 자동으로 localStorage 저장
- JSON 직렬화/역직렬화 처리

### `src/hooks/useSound.ts`

Web Audio API를 사용한 효과음을 제공합니다.

```typescript
const { playCorrectSound, playWrongSound, playSuccessSound } = useSound();
```

**효과음:**
- `playCorrectSound()`: 정답 시 (높은 음)
- `playWrongSound()`: 오답 시 (낮은 음)
- `playSuccessSound()`: 게임 완료 시 (화음)

**특징:**
- 외부 오디오 파일 불필요
- AudioContext 재사용으로 성능 최적화

---

## 스타일

### `src/App.css`

전체 앱 스타일을 정의합니다.

**구조:**
1. CSS 변수 (색상, 그림자)
2. 전역 스타일
3. 컴포넌트별 스타일
4. 반응형 미디어 쿼리

**반응형 브레이크포인트:**
- `768px`: 태블릿
- `480px`: 모바일
- `360px`: 소형 모바일

**디자인 특징:**
- 아이 친화적 밝은 색상
- 둥근 모서리 (border-radius: 20-30px)
- 부드러운 그림자
- 애니메이션 (float, bounce, pulse)

---

## 한글 처리 관련

### 유니코드 정규화

macOS에서 한글 입력 시 NFD(분해형)로 저장될 수 있어, NFC(조합형)로 정규화합니다.

```typescript
const normalized = input.normalize('NFC');
```

### IME 조합 처리

한글 입력 중 Enter 키를 누르면 조합이 완료되기 전에 검사될 수 있습니다.
`isComposing` 플래그로 조합 중인지 확인합니다.

```typescript
if (e.nativeEvent.isComposing) return;
```

---

## 배포

### GitHub Actions Workflow

`.github/workflows/deploy.yml`에서 자동 배포를 설정합니다.

**단계:**
1. `npm ci` - 의존성 설치
2. `npm run build` - 프로덕션 빌드
3. GitHub Pages에 `dist/` 업로드

**트리거:**
- `main` 브랜치 푸시
- 수동 실행 (`workflow_dispatch`)
