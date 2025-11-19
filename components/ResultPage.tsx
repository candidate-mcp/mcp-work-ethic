
import React, { useState } from 'react';
import { TemperamentType } from '../types';
import { RESULTS, COMPATIBILITY } from '../constants';
import CharacterIllustration from './CharacterIllustration';

interface ResultPageProps {
  resultType: TemperamentType;
  onRestart: () => void;
}

const typeColorThemes = {
  [TemperamentType.A]: {
    illustrationBg: 'bg-sky-100',
    titleText: 'text-sky-600',
    hashtagBg: 'bg-sky-200',
    hashtagText: 'text-sky-800',
    hashtagBorder: 'border-sky-800',
  },
  [TemperamentType.B]: {
    illustrationBg: 'bg-amber-100',
    titleText: 'text-amber-600',
    hashtagBg: 'bg-amber-200',
    hashtagText: 'text-amber-800',
    hashtagBorder: 'border-amber-800',
  },
  [TemperamentType.C]: {
    illustrationBg: 'bg-rose-100',
    titleText: 'text-rose-600',
    hashtagBg: 'bg-rose-200',
    hashtagText: 'text-rose-800',
    hashtagBorder: 'border-rose-800',
  },
  [TemperamentType.D]: {
    illustrationBg: 'bg-violet-100',
    titleText: 'text-violet-600',
    hashtagBg: 'bg-violet-200',
    hashtagText: 'text-violet-800',
    hashtagBorder: 'border-violet-800',
  },
};

const ResultPage: React.FC<ResultPageProps> = ({ resultType, onRestart }) => {
  const resultData = RESULTS[resultType];
  const theme = typeColorThemes[resultType];
  const compatibility = COMPATIBILITY[resultType];
  const [copySuccess, setCopySuccess] = useState('');

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setCopySuccess('링크 복사 완료!');
      setTimeout(() => setCopySuccess(''), 2000);
    }, () => {
      setCopySuccess('복사 실패 😢');
      setTimeout(() => setCopySuccess(''), 2000);
    });
  };

  const handleShare = async () => {
    const shareData = {
      title: '나의 업무 기질 테스트',
      text: `저는 "${resultData.name}" 타입이래요! 당신의 업무 기질도 테스트해보세요!`,
      url: window.location.href,
    };

    if (navigator.share && navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        // If the user cancels the share action, it's not an error.
        // For other errors, fall back to copying the link.
        if (err.name !== 'AbortError') {
          console.error('Share failed:', err);
          copyLink();
        }
      }
    } else {
      // Fallback for browsers that do not support Web Share API or cannot share the data.
      copyLink();
    }
  };

  return (
    <div className="p-4 md:p-8 bg-white rounded-2xl shadow-[10px_10px_0px_0px_rgba(0,0,0,0.1)] border-2 border-zinc-800 animate-fade-in">
       <style>{`
         @keyframes fade-in {
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fade-in 0.7s ease-out forwards; }
       `}</style>
      <div className="text-center mb-6">
        <p className="text-xl text-zinc-500">나의 업무 기질은</p>
        <h1 className={`text-5xl font-bold my-2 ${theme.titleText}`}>
          {resultData.name}
        </h1>
        <p className="text-lg text-zinc-600 font-bold">{resultData.keywords}</p>
      </div>
      
      <div className={`w-full max-w-[300px] mx-auto aspect-square rounded-lg flex items-center justify-center my-6 p-4 border-2 border-zinc-800 ${theme.illustrationBg}`}>
        <CharacterIllustration resultType={resultType} />
      </div>

      <div className="bg-amber-50/70 p-5 rounded-lg mb-6 border-2 border-zinc-800">
        <p className="text-zinc-800 leading-relaxed text-lg font-bold">{resultData.description}</p>
      </div>

      <div className="bg-amber-50/70 p-5 rounded-lg mb-6 border-2 border-zinc-800">
        <h3 className="text-xl font-bold mb-2 flex items-center text-zinc-700">
          <span className="text-2xl mr-2">💡</span>
          {resultData.recommendation.title}
        </h3>
        <p className="text-zinc-800 leading-relaxed text-lg font-bold">
          {resultData.recommendation.text}
        </p>
      </div>

      <div className="mb-8">
        <h3 className="text-xl font-bold mb-3 text-zinc-700"># 이런 문화랑 잘 맞아요</h3>
        <div className="flex flex-wrap gap-3">
          {resultData.cultureHashtags.map((tag) => (
            <span key={tag} className={`px-4 py-2 rounded-full text-md font-bold border-2 ${theme.hashtagBg} ${theme.hashtagText} ${theme.hashtagBorder}`}>
              {tag}
            </span>
          ))}
        </div>
      </div>
      
      <div className="mt-8 border-2 border-zinc-800 rounded-xl overflow-hidden">
        <div className="grid grid-cols-2 text-center">
            <div className="bg-rose-200 p-3">
                <h3 className="font-bold text-rose-800 text-lg">나와 잘 맞는 친구</h3>
            </div>
            <div className="bg-zinc-200 p-3 border-l-2 border-zinc-800">
                <h3 className="font-bold text-zinc-800 text-lg">나와 잘 안맞는 친구</h3>
            </div>
        </div>
        <div className="grid grid-cols-2 bg-zinc-800">
             <div className="bg-white p-4 flex flex-col items-center justify-center gap-2 min-h-[200px] border-r border-zinc-800">
                {compatibility.good.map(type => (
                <div key={type} className="text-center">
                    <div className="w-24 h-24 mx-auto">
                    <CharacterIllustration resultType={type} />
                    </div>
                    <p className="font-bold mt-2 text-zinc-800 text-lg">{RESULTS[type].name}</p>
                    <p className="text-xs text-zinc-500 mt-1">{RESULTS[type].keywords}</p>
                </div>
                ))}
            </div>
            <div className="bg-white p-4 flex flex-col items-center justify-center gap-2 min-h-[200px] border-l border-zinc-800">
                {compatibility.bad.map(type => (
                <div key={type} className="text-center">
                    <div className="w-24 h-24 mx-auto">
                    <CharacterIllustration resultType={type} />
                    </div>
                    <p className="font-bold mt-2 text-zinc-800 text-lg">{RESULTS[type].name}</p>
                    <p className="text-xs text-zinc-500 mt-1">{RESULTS[type].keywords}</p>
                </div>
                ))}
            </div>
        </div>
      </div>


      <div className="flex flex-col items-center gap-4 mt-8">
        <button
          onClick={handleShare}
          className="w-full px-6 py-3 bg-yellow-300 text-zinc-800 font-bold text-xl rounded-xl transition-all duration-200 transform hover:-translate-y-1 border-2 border-zinc-800"
        >
          {copySuccess || '결과 공유하기'}
        </button>
        <button
          onClick={onRestart}
          className="w-full px-6 py-3 bg-zinc-200 hover:bg-zinc-300 text-zinc-800 font-bold text-xl rounded-xl transition-colors duration-200 border-2 border-zinc-800"
        >
          다시 할래요!
        </button>
      </div>
      
      <div className="text-center mt-6">
        <a
          href="https://www.candidate.im/playground/ai-experience"
          target="_blank"
          rel="noopener noreferrer"
          className="text-zinc-500 hover:text-zinc-800 underline transition-colors text-lg"
        >
          다른 테스트 해보기
        </a>
      </div>
    </div>
  );
};

export default ResultPage;
