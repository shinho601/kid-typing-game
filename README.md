# Kid Typing Game

8세 아이를 위한 한글/영어 타이핑 연습 게임입니다.

## Demo

**[https://shinho601.github.io/kid-typing-game/](https://shinho601.github.io/kid-typing-game/)**

## Features

- **한글/영어 선택**: 게임 시작 시 원하는 언어 선택
- **글자/단어 연습 모드**: 초보자용 글자 연습, 중급자용 단어 연습
- **키보드 가이드**: 눌러야 할 키가 노란색으로 하이라이트, 손가락별 색상 구분
- **콤보 시스템**: 연속 정답 시 보너스 점수
- **격려 메시지**: 맞출 때마다 칭찬 메시지 표시
- **효과음**: Web Audio API를 사용한 정답/오답 효과음
- **점수 저장**: localStorage에 점수 자동 저장, 상위 10개 기록 표시
- **반응형 디자인**: 데스크톱, 태블릿, 모바일 지원

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** - 빌드 도구
- **Web Audio API** - 효과음
- **localStorage** - 점수 저장
- **GitHub Actions** - CI/CD
- **GitHub Pages** - 호스팅

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
# 저장소 클론
git clone https://github.com/shinho601/kid-typing-game.git
cd kid-typing-game

# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

브라우저에서 `http://localhost:5173` 접속

### Build

```bash
npm run build
```

빌드 결과물은 `dist/` 폴더에 생성됩니다.

## Deployment

### GitHub Pages 자동 배포

이 프로젝트는 GitHub Actions를 통해 `main` 브랜치에 푸시하면 자동으로 GitHub Pages에 배포됩니다.

#### 배포 설정 방법

1. GitHub 저장소 Settings > Pages 이동
2. Source를 "GitHub Actions"로 설정
3. `main` 브랜치에 푸시하면 자동 배포

#### 수동 배포 트리거

```bash
gh workflow run deploy.yml
```

### 다른 도메인에 배포 시

`vite.config.ts`의 `base` 경로를 수정하세요:

```typescript
export default defineConfig({
  plugins: [react()],
  base: '/your-repo-name/',  // GitHub Pages
  // base: '/',               // 루트 도메인
})
```

## Project Structure

```
src/
├── components/          # React 컴포넌트
│   ├── Keyboard.tsx     # 가상 키보드 표시
│   ├── LanguageSelect.tsx # 언어 선택 화면
│   ├── ModeSelect.tsx   # 모드 선택 화면
│   ├── ScoreBoard.tsx   # 점수판
│   └── TypingGame.tsx   # 메인 게임 로직
├── data/
│   └── gameData.ts      # 게임 데이터 (글자, 단어, 메시지)
├── hooks/
│   ├── useLocalStorage.ts # localStorage 커스텀 훅
│   └── useSound.ts      # 효과음 커스텀 훅
├── types.ts             # TypeScript 타입 정의
├── App.tsx              # 메인 앱 컴포넌트
├── App.css              # 스타일
└── main.tsx             # 앱 엔트리포인트
```

자세한 소스코드 설명은 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)를 참조하세요.

## License

MIT

## Author

Made with love for my daughter
