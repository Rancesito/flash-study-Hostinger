import React, { useState } from 'react';
import { Summary } from '../types';
import { ClipboardIcon, CheckIcon } from './icons';

interface SummariesViewProps {
  summaries: Summary | null;
}

type SummaryLevel = keyof Summary;

const SummaryCard: React.FC<{ title: string, content: string }> = ({ title, content }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(content);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="bg-white dark:bg-dark-card p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-intense-blue">{title}</h3>
                <button 
                    onClick={handleCopy}
                    className="p-2 rounded-full hover:bg-warm-gray dark:hover:bg-dark-bg transition-colors"
                    aria-label="Copiar resumen"
                >
                    {copied ? <CheckIcon className="w-5 h-5 text-green-500"/> : <ClipboardIcon className="w-5 h-5 text-dark-gray dark:text-gray-300"/>}
                </button>
            </div>
            <p className="text-dark-gray dark:text-gray-300 whitespace-pre-wrap leading-relaxed">{content}</p>
        </div>
    );
};


export const SummariesView: React.FC<SummariesViewProps> = ({ summaries }) => {
  const [activeTab, setActiveTab] = useState<SummaryLevel>('medium');

  if (!summaries) {
    return <div className="text-center text-dark-gray dark:text-gray-400 p-8 bg-white dark:bg-dark-card rounded-lg">Genera resúmenes para verlos aquí.</div>;
  }

  const tabs: { key: SummaryLevel, label: string }[] = [
    { key: 'brief', label: 'Súper Breve' },
    { key: 'medium', label: 'Medio' },
    { key: 'detailed', label: 'Detallado' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-center border-b border-warm-gray dark:border-gray-700">
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === tab.key
                ? 'border-b-2 border-intense-blue text-intense-blue dark:text-soft-white'
                : 'text-dark-gray dark:text-gray-400 hover:text-soft-black dark:hover:text-soft-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      
      <div>
        {activeTab === 'brief' && <SummaryCard title="Resumen Súper Breve" content={summaries.brief} />}
        {activeTab === 'medium' && <SummaryCard title="Resumen Medio" content={summaries.medium} />}
        {activeTab === 'detailed' && <SummaryCard title="Resumen Detallado" content={summaries.detailed} />}
      </div>
    </div>
  );
};