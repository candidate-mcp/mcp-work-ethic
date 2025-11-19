import React from 'react';

interface ProgressBarProps {
  current: number;
  total: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ current, total }) => {
  const percentage = (current / total) * 100;

  return (
    <div>
      <div className="text-center mb-2 text-lg text-zinc-500 font-bold">
        <span>{current} / {total}</span>
      </div>
      <div className="w-full bg-zinc-200 rounded-full h-4 border-2 border-zinc-800">
        <div
          className="bg-pink-400 h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar;