import React, { useState, useCallback, useEffect } from 'react';
import StartPage from './components/StartPage';
import QuestionPage from './components/QuestionPage';
import ResultPage from './components/ResultPage';
import { TemperamentType, Scores } from './types';
import { QUESTIONS } from './constants';

type Page = 'start' | 'question' | 'result';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('start');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [scores, setScores] = useState<Scores>({
    [TemperamentType.A]: 0,
    [TemperamentType.B]: 0,
    [TemperamentType.C]: 0,
    [TemperamentType.D]: 0,
  });
  const [resultType, setResultType] = useState<TemperamentType | null>(null);

  // Effect to handle finishing the quiz
  useEffect(() => {
    if (currentQuestionIndex >= QUESTIONS.length) {
      // Calculate result
      let maxScore = -1;
      let finalType: TemperamentType = TemperamentType.A;
      // Simple tie-breaking: first one wins. Could be randomized.
      for (const t of [TemperamentType.A, TemperamentType.B, TemperamentType.C, TemperamentType.D]) {
        if (scores[t] > maxScore) {
          maxScore = scores[t];
          finalType = t;
        }
      }
      setResultType(finalType);
      setCurrentPage('result');
    }
  }, [currentQuestionIndex, scores]);

  const handleStart = useCallback(() => {
    setCurrentPage('question');
  }, []);

  const handleAnswer = useCallback((type: TemperamentType) => {
    setScores(prevScores => ({
      ...prevScores,
      [type]: prevScores[type] + 1,
    }));
    setCurrentQuestionIndex(prevIndex => prevIndex + 1);
  }, []);
  
  const handleRestart = useCallback(() => {
    setCurrentPage('start');
    setCurrentQuestionIndex(0);
    setScores({
      [TemperamentType.A]: 0,
      [TemperamentType.B]: 0,
      [TemperamentType.C]: 0,
      [TemperamentType.D]: 0,
    });
    setResultType(null);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'start':
        return <StartPage onStart={handleStart} />;
      case 'question':
        // Guard against rendering with an out-of-bounds index
        if (currentQuestionIndex >= QUESTIONS.length) {
          return null; // Render nothing while transitioning to result
        }
        return (
          <QuestionPage
            question={QUESTIONS[currentQuestionIndex]}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={QUESTIONS.length}
            onAnswer={handleAnswer}
          />
        );
      case 'result':
        if (resultType) {
          return <ResultPage resultType={resultType} onRestart={handleRestart} />;
        }
        return null; // or a loading/error state
      default:
        return <StartPage onStart={handleStart} />;
    }
  };

  return (
    <div className="bg-amber-50 text-zinc-800 min-h-screen flex items-center justify-center p-4 font-['Gaegu']">
      <div className="w-full max-w-md mx-auto">
        {renderPage()}
      </div>
    </div>
  );
};

export default App;