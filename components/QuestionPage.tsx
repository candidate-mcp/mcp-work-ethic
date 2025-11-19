import React, { useState, useEffect } from 'react';
import { Question, TemperamentType } from '../types';
import ProgressBar from './ProgressBar';

interface QuestionPageProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (type: TemperamentType) => void;
}

const QuestionPage: React.FC<QuestionPageProps> = ({ question, questionNumber, totalQuestions, onAnswer }) => {
  const [fade, setFade] = useState(false);

  useEffect(() => {
    // Fade in on new question
    const timer = setTimeout(() => setFade(true), 50);
    return () => {
      clearTimeout(timer);
      setFade(false);
    };
  }, [question]);
  
  const handleOptionClick = (type: TemperamentType) => {
    setFade(false);
    setTimeout(() => {
      onAnswer(type);
    }, 300); // Wait for fade out animation
  };

  return (
    <div className={`transition-opacity duration-300 ${fade ? 'opacity-100' : 'opacity-0'}`}>
      <div className="p-6 sm:p-8 bg-white rounded-2xl shadow-[10px_10px_0px_0px_rgba(0,0,0,0.1)] border-2 border-zinc-800">
        <ProgressBar current={questionNumber} total={totalQuestions} />
        <h2 className="text-3xl md:text-4xl font-bold my-8 text-center h-28 flex items-center justify-center leading-tight">
          {question.question}
        </h2>
        <div className="flex flex-col space-y-4">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleOptionClick(option.type)}
              className="w-full text-center p-5 bg-amber-100 rounded-xl hover:bg-yellow-300 transition-all duration-200 transform hover:-translate-y-1 border-2 border-zinc-800"
            >
              <p className="text-xl font-bold">{option.text}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuestionPage;