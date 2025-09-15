import React, { useState } from 'react';
import { SunIcon, MoonIcon, SparklesIcon, StarIcon, InfinityIcon } from './icons';
import { AppView } from '../types';
// FIX: Updated User type import for Firebase v8 compatibility.
import type { User } from '../firebase';


interface HeaderProps {
  activeView: AppView;
  setActiveView: (view: AppView) => void;
  credits?: number;
  isPremium: boolean;
  user: User | null;
  onSignIn: () => void;
  onSignOut: () => void;
  onOpenLearningModal: () => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const NavButton: React.FC<{
  label: string;
  view: AppView;
  activeView: AppView;
  onClick: (view: AppView) => void;
}> = ({ label, view, activeView, onClick }) => {
  const isActive = activeView === view;
  return (
    <button
      onClick={() => onClick(view)}
      className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
        isActive
          ? 'bg-intense-blue text-white'
          : 'text-dark-gray dark:text-gray-300 hover:bg-warm-gray dark:hover:bg-dark-card'
      }`}
    >
      {label}
    </button>
  );
};

const PremiumNavButton: React.FC<{
  activeView: AppView;
  onClick: (view: AppView) => void;
}> = ({ activeView, onClick }) => {
  const isActive = activeView === AppView.Premium;
  return (
    <button
      onClick={() => onClick(AppView.Premium)}
      className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-semibold transition-all duration-300 transform hover:scale-105 ${
        isActive
          ? 'bg-mustard-yellow text-soft-black shadow-lg'
          : 'bg-mustard-yellow/90 text-soft-black hover:bg-mustard-yellow'
      }`}
    >
      <StarIcon className="w-4 h-4" />
      Premium
    </button>
  );
};


const DarkModeToggle: React.FC<{ isDarkMode: boolean; toggleDarkMode: () => void; }> = ({ isDarkMode, toggleDarkMode }) => {
    return (
        <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full text-dark-gray dark:text-gray-300 hover:bg-warm-gray dark:hover:bg-dark-card transition-colors duration-200"
            aria-label="Cambiar modo oscuro"
        >
            {isDarkMode ? <SunIcon className="w-6 h-6" /> : <MoonIcon className="w-6 h-6" />}
        </button>
    );
};

const UserProfile: React.FC<{ user: User; onSignOut: () => void; }> = ({ user, onSignOut }) => {
    const [isOpen, setIsOpen] = useState(false);
    
    return (
        <div className="relative">
            <button onClick={() => setIsOpen(!isOpen)} className="w-9 h-9 rounded-full overflow-hidden border-2 border-intense-blue/50 hover:border-intense-blue transition">
                <img src={user.photoURL || undefined} alt={user.displayName || "User"} referrerPolicy="no-referrer" />
            </button>
            {isOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-dark-card rounded-md shadow-lg py-1 z-20">
                    <div className="px-4 py-2 text-sm text-dark-gray dark:text-gray-300 border-b border-warm-gray dark:border-gray-600">
                        <p className="font-semibold truncate">{user.displayName}</p>
                        <p className="text-xs truncate">{user.email}</p>
                    </div>
                    <button onClick={onSignOut} className="block w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-warm-gray dark:hover:bg-gray-600">
                        Cerrar Sesión
                    </button>
                </div>
            )}
        </div>
    )
};


export const Header: React.FC<HeaderProps> = ({ activeView, setActiveView, credits, isPremium, user, onSignIn, onSignOut, onOpenLearningModal, isDarkMode, toggleDarkMode }) => {
  return (
    <header className="bg-white/80 dark:bg-dark-card/80 backdrop-blur-sm sticky top-0 z-10 shadow-sm">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveView(AppView.Home)}>
                <SparklesIcon className="w-8 h-8 text-intense-blue"/>
                <h1 className="text-2xl font-bold text-soft-black dark:text-soft-white">Flash Study</h1>
            </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
            <nav className="hidden md:flex items-center space-x-2 bg-warm-gray/50 dark:bg-dark-bg p-1 rounded-lg">
              <NavButton label="Tarjetas" view={AppView.Flashcards} activeView={activeView} onClick={setActiveView} />
              <NavButton label="NeuroFlash" view={AppView.NeuroFlash} activeView={activeView} onClick={setActiveView} />
              <NavButton label="Resúmenes" view={AppView.Summaries} activeView={activeView} onClick={setActiveView} />
              <NavButton label="Exámenes" view={AppView.Tests} activeView={activeView} onClick={setActiveView} />
              <NavButton label="Tareas" view={AppView.Homework} activeView={activeView} onClick={setActiveView} />
            </nav>
            {isPremium ? (
                <div className="flex items-center gap-2 text-sm font-medium text-mustard-yellow bg-mustard-yellow/10 dark:bg-yellow-900/40 px-3 py-1.5 rounded-full" title="¡Tu cuenta Premium tiene generaciones ilimitadas!">
                    <InfinityIcon className="w-5 h-5"/>
                    <span className="font-bold">Premium</span>
                </div>
            ) : credits !== undefined && (
              <div className="text-sm font-medium text-dark-gray dark:text-gray-300 bg-warm-gray/50 dark:bg-dark-bg px-3 py-1.5 rounded-full" title={`Tienes ${credits} creaciones gratuitas restantes para hoy.`}>
                  <span className="hidden sm:inline">Créditos: </span>
                  <span className="font-bold text-soft-black dark:text-soft-white">{credits}/5</span>
              </div>
            )}
            <PremiumNavButton activeView={activeView} onClick={setActiveView} />
            <button
                onClick={onOpenLearningModal}
                className="p-2 rounded-full text-dark-gray dark:text-gray-300 hover:bg-warm-gray dark:hover:bg-dark-card transition-colors duration-200"
                aria-label="Descubre las técnicas de aprendizaje"
                title="Descubre las técnicas de aprendizaje"
            >
                <span className="text-2xl" role="img" aria-label="Cerebro">🧠</span>
            </button>
            <DarkModeToggle isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
            {user ? <UserProfile user={user} onSignOut={onSignOut} /> : (
                <button onClick={onSignIn} className="px-4 py-2 bg-intense-blue text-white rounded-lg font-semibold text-sm hover:bg-blue-600 transition-colors">
                    Iniciar Sesión
                </button>
            )}
        </div>
      </div>
       <nav className="md:hidden flex items-center justify-around bg-warm-gray/50 dark:bg-dark-bg p-2">
          <NavButton label="Tarjetas" view={AppView.Flashcards} activeView={activeView} onClick={setActiveView} />
          <NavButton label="NeuroFlash" view={AppView.NeuroFlash} activeView={activeView} onClick={setActiveView} />
          <NavButton label="Resúmenes" view={AppView.Summaries} activeView={activeView} onClick={setActiveView} />
          <NavButton label="Exámenes" view={AppView.Tests} activeView={activeView} onClick={setActiveView} />
          <NavButton label="Tareas" view={AppView.Homework} activeView={activeView} onClick={setActiveView} />
        </nav>
    </header>
  );
};