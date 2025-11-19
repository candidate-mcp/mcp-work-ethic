import React from 'react';
import CharacterIllustration from './CharacterIllustration';
import { TemperamentType } from '../types';
import { RESULTS } from '../constants';

interface StartPageProps {
  onStart: () => void;
}

const StartPage: React.FC<StartPageProps> = ({ onStart }) => {
  const characterTypes = [TemperamentType.A, TemperamentType.B, TemperamentType.C, TemperamentType.D];

  return (
    <div className="text-center flex flex-col items-center justify-center min-h-screen py-12">
      <div className="mb-8">
        <span className="text-5xl">🪴</span>
        <span className="text-7xl mx-4">💻</span>
        <span className="text-5xl">☕️</span>
      </div>
      <h2 className="text-2xl text-zinc-600 font-normal mb-4">
        나는 어떤 동료일까?
      </h2>
      <h1 className="text-6xl font-bold mb-8 text-zinc-800 tracking-tight">
        업무 기질 테스트
      </h1>
      
      <div className="w-full max-w-md p-6 bg-amber-100/50 rounded-2xl border-2 border-zinc-800 mb-12">
        <h3 className="text-xl font-bold text-zinc-700 mb-4">어떤 기질의 친구들이 있을까요?</h3>
        <div className="grid grid-cols-4 gap-2">
          {characterTypes.map((type) => (
            <div key={type} className="flex flex-col items-center">
              <div className="w-20 h-20 p-1 bg-white/70 rounded-full border border-zinc-300">
                <CharacterIllustration resultType={type} />
              </div>
              <p className="mt-2 text-sm font-bold text-zinc-800">{RESULTS[type].name}</p>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={onStart}
        className="w-full max-w-xs px-8 py-4 bg-yellow-300 text-zinc-800 font-bold text-2xl rounded-2xl transition-all duration-200 transform hover:scale-105 border-2 border-zinc-800 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none"
      >
        테스트 시작!
      </button>
    </div>
  );
};

export default StartPage;