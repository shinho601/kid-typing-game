// 영어 글자들 (소문자)
export const englishLetters = 'abcdefghijklmnopqrstuvwxyz'.split('');

// 영어 쉬운 단어들 (초등 저학년용)
export const englishWords = [
  'cat', 'dog', 'sun', 'mom', 'dad', 'red', 'big', 'run', 'fun', 'hat',
  'cup', 'pen', 'bed', 'box', 'bus', 'car', 'toy', 'joy', 'boy', 'girl',
  'book', 'love', 'star', 'moon', 'fish', 'bird', 'tree', 'hand', 'foot', 'head',
  'apple', 'happy', 'puppy', 'bunny', 'candy', 'dance', 'smile', 'dream', 'heart', 'flower'
];

// 한글 자음
export const koreanConsonants = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];

// 한글 모음
export const koreanVowels = ['ㅏ', 'ㅑ', 'ㅓ', 'ㅕ', 'ㅗ', 'ㅛ', 'ㅜ', 'ㅠ', 'ㅡ', 'ㅣ'];

// 한글 기본 글자 (쉬운 것들 + 받침 있는 글자)
export const koreanLetters = [
  // 받침 없는 글자
  '가', '나', '다', '라', '마', '바', '사', '아', '자', '차', '카', '타', '파', '하',
  '고', '노', '도', '로', '모', '보', '소', '오', '조', '초', '코', '토', '포', '호',
  '구', '누', '두', '루', '무', '부', '수', '우', '주', '추', '쿠', '투', '푸', '후',
  // 받침 있는 글자
  '간', '난', '단', '란', '만', '반', '산', '안', '잔', '한',
  '강', '낭', '당', '랑', '망', '방', '상', '양', '장', '항',
  '곰', '놈', '돔', '봄', '솜', '좀',
  '공', '농', '동', '봉', '송', '종', '콩', '통', '홍',
  '달', '말', '발', '살', '알', '잘', '탈', '팔',
  '각', '막', '박', '삭', '작', '학',
  '감', '남', '담', '람', '밤', '삼', '참', '함',
  '갑', '답', '밥', '잡', '집', '숲'
];

// 한글 쉬운 단어들
export const koreanWords = [
  // 가족
  '엄마', '아빠', '사랑', '언니', '오빠', '동생', '할머니', '할아버지', '가족', '아기',
  // 자연
  '하늘', '바다', '나무', '꽃', '별', '달', '해', '구름', '비', '눈', '바람', '산', '강', '무지개',
  // 동물
  '고양이', '강아지', '토끼', '새', '물고기', '나비', '개미', '벌', '거북이', '코끼리',
  '사자', '호랑이', '곰', '펭귄', '다람쥐', '돌고래', '기린', '원숭이',
  // 과일/음식
  '사과', '바나나', '포도', '딸기', '수박', '참외', '복숭아', '귤', '김밥', '떡볶이',
  '라면', '치킨', '피자', '아이스크림', '우유', '빵', '과자',
  // 학교/생활
  '학교', '친구', '선생님', '공부', '놀이', '음악', '그림', '책', '연필', '지우개',
  '가방', '운동', '노래', '춤', '꿈',
  // 색깔
  '빨강', '노랑', '파랑', '초록', '분홍', '보라', '하양', '검정',
  // 장소/사물
  '집', '공원', '병원', '자동차', '비행기', '기차', '자전거', '전화', '시계', '우산'
];

// 격려 메시지
export const encouragements = {
  correct: [
    '잘했어요! 👏',
    '대단해요! ⭐',
    '최고예요! 🌟',
    '멋져요! 💖',
    '굉장해요! 🎉',
    '완벽해요! ✨',
    '천재예요! 🧠',
    '훌륭해요! 🏆'
  ],
  wrong: [
    '괜찮아요, 다시 해봐요! 💪',
    '힘내요! 😊',
    '조금만 더! 🌈',
    '천천히 해도 돼요! 🐢'
  ],
  gameEnd: [
    '정말 잘했어요! 🎊',
    '오늘도 열심히 했네요! 👍',
    '다음엔 더 잘할 수 있어요! 🚀'
  ]
};

// 키보드 레이아웃 - 영어
export const englishKeyboardLayout = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm']
];

// 키보드 레이아웃 - 한글
export const koreanKeyboardLayout = [
  ['ㅂ', 'ㅈ', 'ㄷ', 'ㄱ', 'ㅅ', 'ㅛ', 'ㅕ', 'ㅑ', 'ㅐ', 'ㅔ'],
  ['ㅁ', 'ㄴ', 'ㅇ', 'ㄹ', 'ㅎ', 'ㅗ', 'ㅓ', 'ㅏ', 'ㅣ'],
  ['ㅋ', 'ㅌ', 'ㅊ', 'ㅍ', 'ㅠ', 'ㅜ', 'ㅡ']
];

// 손가락 색상 (홈 포지션 기준)
export const fingerColors: Record<string, string> = {
  'left-pinky': '#FFB3BA',   // 분홍
  'left-ring': '#FFDFBA',    // 주황
  'left-middle': '#FFFFBA',  // 노랑
  'left-index': '#BAFFC9',   // 연두
  'right-index': '#BAE1FF',  // 하늘
  'right-middle': '#E0BBE4', // 라벤더
  'right-ring': '#FFC6FF',   // 핫핑크
  'right-pinky': '#C9C9FF'   // 연보라
};

// 각 키와 손가락 매핑 (영어)
export const keyFingerMap: Record<string, string> = {
  // 왼손 새끼
  'q': 'left-pinky', 'a': 'left-pinky', 'z': 'left-pinky',
  // 왼손 약지
  'w': 'left-ring', 's': 'left-ring', 'x': 'left-ring',
  // 왼손 중지
  'e': 'left-middle', 'd': 'left-middle', 'c': 'left-middle',
  // 왼손 검지
  'r': 'left-index', 'f': 'left-index', 'v': 'left-index',
  't': 'left-index', 'g': 'left-index', 'b': 'left-index',
  // 오른손 검지
  'y': 'right-index', 'h': 'right-index', 'n': 'right-index',
  'u': 'right-index', 'j': 'right-index', 'm': 'right-index',
  // 오른손 중지
  'i': 'right-middle', 'k': 'right-middle',
  // 오른손 약지
  'o': 'right-ring', 'l': 'right-ring',
  // 오른손 새끼
  'p': 'right-pinky'
};
