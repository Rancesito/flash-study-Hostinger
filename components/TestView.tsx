import React, { useState, useEffect, useMemo } from 'react';
import { TestQuestion, QuestionType } from '../types';

interface TestViewProps {
  questions: TestQuestion[];
}

const getInitialAnswers = (questions: TestQuestion[]) => new Array(questions.length).fill(null);

export const TestView: React.FC<TestViewProps> = ({ questions }) => {
  const [userAnswers, setUserAnswers] = useState<Array<string | null>>(() => getInitialAnswers(questions));
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [time, setTime] = useState(0);
  const [timerOn, setTimerOn] = useState(false);

  useEffect(() => {
    setUserAnswers(getInitialAnswers(questions));
    setIsSubmitted(false);
    setTime(0);
    setTimerOn(questions.length > 0);
  }, [questions]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (timerOn && !isSubmitted) {
      interval = setInterval(() => {
        setTime(prevTime => prevTime + 1);
      }, 1000);
    } else {
      if (interval) clearInterval(interval);
    }
    return () => { if (interval) clearInterval(interval) };
  }, [timerOn, isSubmitted]);

  const handleAnswerChange = (questionIndex: number, answer: string) => {
    const newAnswers = [...userAnswers];
    newAnswers[questionIndex] = answer;
    setUserAnswers(newAnswers);
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    setTimerOn(false);
  };

  const score = useMemo(() => {
    if (!isSubmitted) return 0;
    return questions.reduce((acc, question, index) => {
      const correctAnswer = question.correctAnswer || '';
      const userAnswer = userAnswers[index] || '';
      return correctAnswer.toLowerCase() === userAnswer.toLowerCase() ? acc + 1 : acc;
    }, 0);
  }, [isSubmitted, questions, userAnswers]);

  const formatTime = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  if (questions.length === 0) {
    return <div className="text-center text-dark-gray dark:text-gray-400 p-8 bg-white dark:bg-dark-card rounded-lg">Genera un examen para comenzar tu simulación.</div>;
  }

  const renderQuestion = (question: TestQuestion, index: number) => {
    const userAnswer = userAnswers[index];
    const isCorrect = isSubmitted && question.correctAnswer.toLowerCase() === userAnswer?.toLowerCase();
    const isIncorrect = isSubmitted && !isCorrect;

    const baseClasses = "p-4 rounded-lg border";
    const statusClasses = isCorrect ? "border-green-500 bg-green-50 dark:bg-green-900/50" : isIncorrect ? "border-red-500 bg-red-50 dark:bg-red-900/50" : "border-warm-gray dark:border-gray-600";
    
    return (
        <div key={index} className={`${baseClasses} ${statusClasses}`}>
            <p className="font-semibold mb-3">{index + 1}. {question.question.replace('[BLANCO]', '______')}</p>
            {question.type === 'mcq' && question.options && (
                <div className="space-y-2">
                    {question.options.map((option, optIndex) => (
                        <label key={optIndex} className="flex items-center gap-3 p-2 rounded-md cursor-pointer hover:bg-warm-gray dark:hover:bg-dark-bg transition-colors">
                            <input
                                type="radio"
                                name={`question-${index}`}
                                value={option}
                                checked={userAnswer === option}
                                onChange={(e) => handleAnswerChange(index, e.target.value)}
                                disabled={isSubmitted}
                                className="form-radio text-intense-blue focus:ring-intense-blue"
                            />
                            <span>{option}</span>
                        </label>
                    ))}
                </div>
            )}
            {question.type === 'tf' && (
                 <div className="flex gap-4">
                    {['Verdadero', 'Falso'].map(option => (
                        <label key={option} className="flex items-center gap-2 cursor-pointer">
                            <input type="radio" name={`question-${index}`} value={option} checked={userAnswer === option} onChange={e => handleAnswerChange(index, e.target.value)} disabled={isSubmitted} className="form-radio text-intense-blue"/>
                            {option}
                        </label>
                    ))}
                </div>
            )}
            {question.type === 'fill' && (
                <input
                    type="text"
                    value={userAnswer || ''}
                    onChange={(e) => handleAnswerChange(index, e.target.value)}
                    disabled={isSubmitted}
                    className="w-full p-2 border border-warm-gray dark:border-gray-600 rounded-md bg-soft-white dark:bg-dark-bg focus:ring-2 focus:ring-intense-blue outline-none"
                />
            )}
             {isSubmitted && (
                <div className={`mt-3 text-sm font-bold ${isCorrect ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'}`}>
                   {isCorrect ? '¡Correcto!' : `Respuesta Correcta: ${question.correctAnswer}`}
                </div>
            )}
        </div>
    );
  };
  
  if (isSubmitted) {
    return (
        <div className="bg-white dark:bg-dark-card p-6 rounded-lg shadow-md text-center space-y-4">
            <h2 className="text-2xl font-bold">Resultados del Examen</h2>
            <div className="text-4xl font-bold text-intense-blue">
                {score} / {questions.length}
            </div>
            <p className="text-lg">({((score / questions.length) * 100).toFixed(2)}%)</p>
            <p>Tiempo transcurrido: {formatTime(time)}</p>
            <button onClick={() => { setIsSubmitted(false); setUserAnswers(getInitialAnswers(questions)); setTime(0); setTimerOn(true); }} className="px-6 py-2 bg-intense-blue text-white font-bold rounded-lg shadow-md hover:bg-blue-600 transition-colors">
                Repetir Examen
            </button>
            <div className="space-y-4 pt-4 text-left">{questions.map(renderQuestion)}</div>
        </div>
    )
  }

  return (
    <div className="space-y-6">
        <div className="sticky top-[70px] md:top-[65px] z-5 bg-soft-white/80 dark:bg-dark-bg/80 backdrop-blur-sm p-4 rounded-lg shadow-md flex justify-between items-center">
            <h2 className="text-xl font-bold">Examen de Práctica</h2>
            <div className="text-lg font-mono bg-warm-gray dark:bg-dark-card px-3 py-1 rounded-md">{formatTime(time)}</div>
        </div>
        <div className="space-y-4">
            {questions.map(renderQuestion)}
        </div>
        <div className="flex justify-center pt-4">
            <button
                onClick={handleSubmit}
                className="px-8 py-3 bg-mustard-yellow text-soft-black text-lg font-bold rounded-lg shadow-lg hover:opacity-90 transition-opacity"
            >
                Entregar Examen
            </button>
        </div>
    </div>
  );
};