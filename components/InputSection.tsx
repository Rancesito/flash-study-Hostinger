import React, { useState, useEffect } from 'react';
import { SparklesIcon, StarIcon } from './icons';
import { AppView } from '../types';

interface InputSectionProps {
  sourceText: string;
  setSourceText: (text: string) => void;
  onGenerate: (params?: { mode?: 'idea'; content?: string; numQuestions?: number }) => void;
  isLoading: boolean;
  activeView: AppView;
  credits: number;
  isPremium: boolean;
  setActiveView: (view: AppView) => void;
}

const viewToAction: Record<AppView, string> = {
    [AppView.Home]: '',
    [AppView.Flashcards]: 'Generar Tarjetas',
    [AppView.NeuroFlash]: 'Generar NeuroFlashes',
    [AppView.Summaries]: 'Generar Resúmenes',
    [AppView.Tests]: 'Generar Examen',
    [AppView.Homework]: 'Generar Solución',
    [AppView.Premium]: '',
}

const helperTextMap = {
    [AppView.Flashcards]: {
        text: 'Pega tus notas para generar tarjetas de memoria.',
        idea: 'Escribe un tema o concepto y la IA creará las tarjetas por ti.'
    },
    [AppView.NeuroFlash]: {
        text: 'Pega tus notas para generar tarjetas con pistas visuales (emojis).',
        idea: 'Escribe un tema y la IA creará tarjetas con emojis para potenciar tu memoria.'
    },
    [AppView.Tests]: {
        text: 'Pega tus notas para generar un examen de práctica.',
        idea: 'Escribe un tema o concepto y la IA creará el examen por ti.'
    },
    [AppView.Homework]: {
        text: 'Pega el enunciado de tu tarea o tu pregunta para obtener una solución.',
        idea: ''
    }
};


export const InputSection: React.FC<InputSectionProps> = ({ sourceText, setSourceText, onGenerate, isLoading, activeView, credits, isPremium, setActiveView }) => {
  const [mode, setMode] = useState<'text' | 'idea'>('text');
  const [idea, setIdea] = useState('');
  const [numQuestions, setNumQuestions] = useState('10');

  useEffect(() => {
    setMode('text');
    setIdea('');
  }, [activeView]);
  
  const handleGenerateClick = () => {
    if (!isPremium && credits <= 0) {
      setActiveView(AppView.Premium);
      return;
    }

    const parsedNumQuestions = parseInt(numQuestions, 10) || 10;
    const commonParams = activeView === AppView.Tests ? { numQuestions: parsedNumQuestions } : {};

    if ((activeView === AppView.Flashcards || activeView === AppView.Tests || activeView === AppView.NeuroFlash) && mode === 'idea') {
      onGenerate({ mode: 'idea', content: idea, ...commonParams });
    } else {
      onGenerate(commonParams);
    }
  };
  
  const showTabs = activeView === AppView.Flashcards || activeView === AppView.Tests || activeView === AppView.NeuroFlash;
  const currentHelperText = helperTextMap[activeView as keyof typeof helperTextMap];

  const isOutOfCredits = !isPremium && credits <= 0;
  const isInputEmpty = (showTabs && mode === 'text' && !sourceText.trim()) ||
                       (showTabs && mode === 'idea' && !idea.trim()) ||
                       (!showTabs && !sourceText.trim());

  const isGenerateDisabled = isLoading || (!isOutOfCredits && isInputEmpty);


  const getButtonText = () => {
      if (isLoading) return 'Generando...';
      if (isOutOfCredits) return 'Obtener Premium';
      return viewToAction[activeView] || 'Generar';
  }

  const TabButton: React.FC<{ label: string, currentMode: 'text' | 'idea', targetMode: 'text' | 'idea' }> = ({ label, currentMode, targetMode }) => (
    <button
      onClick={() => setMode(targetMode)}
      className={`w-1/2 py-2 px-4 text-sm font-semibold rounded-md transition-colors duration-200 focus:outline-none ${
        currentMode === targetMode
          ? 'bg-intense-blue text-white shadow'
          : 'text-dark-gray dark:text-gray-300 hover:bg-warm-gray dark:hover:bg-gray-600'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="bg-white dark:bg-dark-card p-6 rounded-lg shadow-md space-y-4">
      <h2 className="text-xl font-semibold text-soft-black dark:text-soft-white">Tu Material de Estudio</h2>
      
      {showTabs ? (
        <>
          <div className="flex justify-center p-1 bg-warm-gray/50 dark:bg-dark-bg rounded-lg">
            <TabButton label="Desde Texto" currentMode={mode} targetMode='text' />
            <TabButton label="Desde una Idea" currentMode={mode} targetMode='idea' />
          </div>
          {mode === 'text' && currentHelperText && <p className="text-sm text-dark-gray dark:text-gray-400">{currentHelperText.text}</p>}
          {mode === 'idea' && currentHelperText && <p className="text-sm text-dark-gray dark:text-gray-400">{currentHelperText.idea}</p>}
        </>
      ) : (
        <p className="text-sm text-dark-gray dark:text-gray-400">{currentHelperText?.text || 'Pega tus notas, un artículo o cualquier texto a continuación para comenzar.'}</p>
      )}

      { (!showTabs || (showTabs && mode === 'text')) && (
        <textarea
          value={sourceText}
          onChange={(e) => setSourceText(e.target.value)}
          placeholder="Pega tu contenido aquí..."
          className="w-full h-48 p-3 border border-warm-gray dark:border-gray-600 rounded-md bg-soft-white dark:bg-dark-bg focus:ring-2 focus:ring-intense-blue focus:outline-none transition"
          disabled={isLoading}
        />
      )}

      { showTabs && mode === 'idea' && (
        <input
          type="text"
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="Ej: Capitales de Europa, Segunda Guerra Mundial..."
          className="w-full p-3 border border-warm-gray dark:border-gray-600 rounded-md bg-soft-white dark:bg-dark-bg focus:ring-2 focus:ring-intense-blue focus:outline-none transition"
          disabled={isLoading}
        />
      )}

      <div className="flex justify-between items-center pt-2">
        <div>
          {activeView === AppView.Tests && (
              <div className="flex items-center gap-3">
              <label htmlFor="numQuestions" className="text-sm font-medium text-dark-gray dark:text-gray-300 whitespace-nowrap">
                  Número de preguntas:
              </label>
              <input
                  type="number"
                  id="numQuestions"
                  value={numQuestions}
                  onChange={(e) => setNumQuestions(e.target.value)}
                  onBlur={(e) => {
                      let num = parseInt(e.target.value, 10);
                      if (isNaN(num) || num < 1) {
                          setNumQuestions('1');
                      } else if (num > 50) {
                          setNumQuestions('50');
                      }
                  }}
                  className="w-20 p-2 border border-warm-gray dark:border-gray-600 rounded-md bg-soft-white dark:bg-dark-bg focus:ring-2 focus:ring-intense-blue focus:outline-none transition"
                  disabled={isLoading}
                  min="1"
                  max="50"
                  placeholder="10"
              />
              </div>
          )}
        </div>
        <button
          onClick={handleGenerateClick}
          disabled={isGenerateDisabled}
          className={`flex items-center gap-2 px-6 py-3 font-bold rounded-lg shadow-md transition-all duration-300 transform hover:scale-105
            ${isOutOfCredits
                ? 'bg-mustard-yellow text-soft-black hover:bg-yellow-400' 
                : 'bg-intense-blue text-white hover:bg-blue-600 disabled:bg-pastel-blue disabled:cursor-not-allowed disabled:scale-100'
            }`
        }
        >
          {isOutOfCredits ? <StarIcon className="w-5 h-5" /> : <SparklesIcon className="w-5 h-5" />}
          {getButtonText()}
        </button>
      </div>
    </div>
  );
};