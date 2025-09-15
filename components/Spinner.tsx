import React from 'react';

export const Spinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-intense-blue"></div>
        <p className="text-dark-gray dark:text-gray-300">La IA está pensando...</p>
    </div>
  );
};