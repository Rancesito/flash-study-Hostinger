import React, { useState, useEffect } from 'react';

interface HomeViewProps {
  onStart: () => void;
}

const motivationalQuotes = [
  "¡Bienvenido de vuelta! ¿Listo para conquistar un nuevo tema?",
  "La disciplina es el puente entre tus metas y tus logros. ¡Empieza a construirlo!",
  "El conocimiento te espera. ¡Vamos a por ello!",
  "Cada tarjeta de memoria es un paso más cerca de tu objetivo.",
  "La mejor manera de predecir el futuro es crearlo. ¡Estudia y crea tu futuro!",
  "No te detengas hasta que te sientas orgulloso. ¡A estudiar!",
];

export const HomeView: React.FC<HomeViewProps> = ({ onStart }) => {
  const [quote, setQuote] = useState('');

  useEffect(() => {
    setQuote(motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]);
  }, []);

  return (
    <div className="text-center p-8 flex flex-col items-center justify-center min-h-[calc(100vh-250px)] md:min-h-[calc(100vh-200px)]">
      <img
        src="https://raw.githubusercontent.com/vita-lottie-characters/logOflash/e92390799d9a3294b8c1c801ba9100515f94ab72/WhatsApp%20Image%202025-08-30%20at%2020.08.03.jpeg"
        alt="Flash Study Logo"
        className="w-24 h-24 mb-6 rounded-lg"
      />
      <h2 className="text-3xl md:text-4xl font-extrabold text-soft-black dark:text-soft-white mb-2">
        Flash Study
      </h2>
      <p className="text-md md:text-lg text-dark-gray dark:text-gray-300 mb-6">
        Aprende más, en menos tiempo.
      </p>
      <blockquote className="text-md text-dark-gray dark:text-gray-400 italic mb-10 max-w-md border-l-4 border-warm-gray dark:border-gray-600 pl-4">
        {quote}
      </blockquote>
      <button
        onClick={onStart}
        className="px-8 py-4 bg-intense-blue text-white font-bold rounded-lg shadow-lg hover:bg-blue-600 transition-transform transform hover:scale-105 duration-300 focus:outline-none focus:ring-4 focus:ring-pastel-blue"
      >
        Empezar Ahora
      </button>
    </div>
  );
};
