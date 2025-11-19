
import { TemperamentType, Question, Result } from './types';
import type { ReactNode } from 'react';

export const QUESTIONS: Question[] = [
  {
    question: "당신에게 '일'이란...",
    options: [
      { text: '익숙한 지도를 보며 보물을 찾는 여정', type: TemperamentType.A },
      { text: '아무도 가보지 않은 미지의 섬을 탐험하는 항해', type: TemperamentType.B },
    ],
  },
  {
    question: '막다른 길에 부딪혔을 때, 당신은...',
    options: [
      { text: '잠시 멈춰 지형을 분석하고 다른 길을 찾는다.', type: TemperamentType.D },
      { text: '동료들과 모여 머리를 맞대고 해결책을 찾는다.', type: TemperamentType.C },
    ],
  },
  {
    question: '동료가 새로운 아이디어를 냈지만, 위험해 보인다. 당신은...',
    options: [
      { text: '먼저 예상되는 문제점과 데이터를 짚어준다.', type: TemperamentType.D },
      { text: '"좋은데요? 일단 작게 시작해볼까요?"라며 지지한다.', type: TemperamentType.B },
    ],
  },
  {
    question: '당신이 가장 만족감을 느끼는 순간은...',
    options: [
      { text: '오랫동안 파고든 문제를 완벽하게 해결했을 때', type: TemperamentType.A },
      { text: '팀원들과 함께 웃으며 프로젝트를 성공시켰을 때', type: TemperamentType.C },
    ],
  },
    {
    question: '당신에게 더 중요한 것은...',
    options: [
      { text: '정해진 절차와 시스템의 안정성', type: TemperamentType.A },
      { text: '변화에 빠르게 대응하는 유연함', type: TemperamentType.B },
    ],
  },
  {
    question: '새로운 기술 스택 도입에 대한 당신의 생각은?',
    options: [
      { text: '안정성이 검증될 때까지 기존 스택을 유지하는 게 좋다.', type: TemperamentType.A },
      { text: '팀의 성장을 위해 함께 스터디하며 도입해보고 싶다.', type: TemperamentType.C },
    ],
  },
  {
    question: '복잡한 프로젝트를 앞두고 당신의 첫 행동은?',
    options: [
      { text: '전체 구조를 파악하고 체계적인 계획부터 세운다.', type: TemperamentType.D },
      { text: '가장 핵심적인 기능부터 빠르게 프로토타이핑한다.', type: TemperamentType.B },
    ],
  },
];

export const RESULTS: Record<TemperamentType, Result> = {
  [TemperamentType.A]: {
    name: '곰베이비',
    keywords: '안정, 깊이, 전문성',
    description: '묵묵히 자신의 자리에서 전문성을 발휘하며 팀의 방향을 밝히는 존재. 예측 가능하고 안정적인 환경에서 최고의 효율을 냅니다.',
    cultureHashtags: ['#안정성', '#전문가존중', '#체계적'],
    recommendation: {
      title: '💡 이런 환경을 추천해요',
      text: '안정적인 대기업, 공공기관처럼 체계가 잡힌 곳에서 꾸준히 전문성을 쌓아가는 커리어를 추천해요. 당신의 꼼꼼함이 빛을 발할 거예요.',
    },
  },
  [TemperamentType.B]: {
    name: '토끼베이비',
    keywords: '도전, 성장, 자율성',
    description: '미지의 영역을 탐험하고 새로운 길을 개척하는 것을 즐기는 모험가. 불확실성을 기회로 여기며 빠르게 성장하는 환경을 선호합니다.',
    cultureHashtags: ['#스타트업', '#자율성', '#빠른성장'],
    recommendation: {
      title: '💡 이런 환경을 추천해요',
      text: '변화가 많고 성과가 바로 드러나는 스타트업이나 신사업팀에서 마음껏 도전하는 것을 추천해요. 불확실성 속에서 당신은 더 성장할 거예요!',
    },
  },
  [TemperamentType.C]: {
    name: '쥐베이비',
    keywords: '협업, 소통, 관계',
    description: '사람들을 연결하고 긍정적인 분위기를 만드는 팀의 중심. 함께 일하며 시너지를 낼 때 가장 큰 만족감을 느낍니다.',
    cultureHashtags: ['#수평적', '#팀워크', '#소통중시'],
    recommendation: {
      title: '💡 이런 환경을 추천해요',
      text: '동료들과 자유롭게 의견을 나누는 수평적인 조직 문화를 가진 곳을 추천해요. 당신의 따뜻함이 팀의 시너지를 폭발시킬 거예요.',
    },
  },
  [TemperamentType.D]: {
    name: '개구리베이비',
    keywords: '논리, 시스템, 효율',
    description: '복잡한 문제를 분석하고 최적의 시스템을 구축하는 전략가. 데이터와 논리에 기반한 의사결정을 중요하게 생각합니다.',
    cultureHashtags: ['#데이터기반', '#효율중시', '#원칙주의'],
    recommendation: {
      title: '💡 이런 환경을 추천해요',
      text: '데이터 기반으로 합리적인 의사결정을 하는 테크 기업이나 금융, 연구 분야를 추천해요. 당신의 논리력이 복잡한 문제를 해결할 거예요.',
    },
  },
};

export const COMPATIBILITY: Record<TemperamentType, { good: TemperamentType[], bad: TemperamentType[] }> = {
  [TemperamentType.A]: { good: [TemperamentType.C], bad: [TemperamentType.B] },
  [TemperamentType.B]: { good: [TemperamentType.D], bad: [TemperamentType.A] },
  [TemperamentType.C]: { good: [TemperamentType.A], bad: [TemperamentType.D] },
  [TemperamentType.D]: { good: [TemperamentType.B], bad: [TemperamentType.C] },
};
