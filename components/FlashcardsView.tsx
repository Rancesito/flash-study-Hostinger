import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { Flashcard } from '../types';
import { ArrowLeftIcon, ArrowRightIcon, RefreshIcon } from './icons';

interface FlashcardsViewProps {
  flashcards: Flashcard[];
  setFlashcards: React.Dispatch<React.SetStateAction<Flashcard[]>>;
}

const SingleFlashcard: React.FC<{ card: Flashcard, isFlipped: boolean, onFlip: () => void }> = ({ card, isFlipped, onFlip }) => {
    return (
        <div className="w-full h-80 [perspective:1000px] cursor-pointer" onClick={onFlip}>
            <div
                className={`relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}
            >
                <div className="absolute w-full h-full p-6 flex items-center justify-center text-center bg-light-beige dark:bg-dark-card rounded-xl shadow-lg [backface-visibility:hidden]">
                    <p className="text-xl md:text-2xl font-semibold text-soft-black dark:text-soft-white">{card.question}</p>
                </div>
                <div className="absolute w-full h-full p-6 flex flex-col items-center justify-center text-center bg-mint-green dark:bg-teal-800 rounded-xl shadow-lg [transform:rotateY(180deg)] [backface-visibility:hidden]">
                    {card.visualHint ? (
                        <span className="text-8xl" role="img" aria-label="Pista visual">{card.visualHint}</span>
                    ) : (
                        <p className="text-lg md:text-xl text-soft-black dark:text-soft-white">{card.answer}</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({ flashcards, setFlashcards }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [flashcards]);

  const handleNext = useCallback(() => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % flashcards.length);
    }, 150);
  }, [flashcards.length]);
  
  const handlePrev = useCallback(() => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length);
    }, 150);
  }, [flashcards.length]);

  const handleShuffle = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setFlashcards(prev => [...prev].sort(() => Math.random() - 0.5));
      setCurrentIndex(0);
    }, 150);
  };

  if (flashcards.length === 0) {
    return <div className="text-center text-dark-gray dark:text-gray-400 p-8 bg-white dark:bg-dark-card rounded-lg">¡Genera algunas tarjetas para empezar a estudiar!</div>;
  }

  const progressPercentage = ((currentIndex + 1) / flashcards.length) * 100;

  return (
    <div className="space-y-6">
      <div className="max-w-2xl mx-auto">
        <SingleFlashcard card={flashcards[currentIndex]} isFlipped={isFlipped} onFlip={() => setIsFlipped(!isFlipped)} />
      </div>

      <div className="max-w-xl mx-auto px-4 space-y-4">
        <div className="w-full bg-warm-gray dark:bg-dark-card rounded-full h-2.5">
            <div className="bg-intense-blue h-2.5 rounded-full transition-all duration-300 ease-out" style={{ width: `${progressPercentage}%` }}></div>
        </div>
        
        <div className="flex justify-between items-center">
            <button
                onClick={handlePrev}
                className="p-4 bg-white dark:bg-dark-card rounded-full shadow-md hover:bg-warm-gray dark:hover:bg-gray-600 transition-all duration-200 transform hover:scale-105"
                aria-label="Tarjeta anterior"
            >
                <ArrowLeftIcon className="w-6 h-6 text-dark-gray dark:text-gray-300" />
            </button>

            <span className="text-lg font-medium text-dark-gray dark:text-gray-300">
                {currentIndex + 1} / {flashcards.length}
            </span>
            
            <button
                onClick={handleNext}
                className="p-4 bg-white dark:bg-dark-card rounded-full shadow-md hover:bg-warm-gray dark:hover:bg-gray-600 transition-all duration-200 transform hover:scale-105"
                aria-label="Tarjeta siguiente"
            >
                <ArrowRightIcon className="w-6 h-6 text-dark-gray dark:text-gray-300" />
            </button>
        </div>
      </div>
      
      <div className="flex justify-center">
        <button 
          onClick={handleShuffle}
          className="flex items-center gap-2 px-4 py-2 bg-mustard-yellow text-soft-black font-semibold rounded-lg shadow hover:opacity-90 transition-opacity"
        >
            <RefreshIcon className="w-5 h-5"/>
            Barajar
        </button>
      </div>
    </div>
  );
};