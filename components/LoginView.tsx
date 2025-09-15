
import React from 'react';

interface LoginViewProps {
    onSignIn: () => void;
}

const GoogleIcon: React.FC = () => (
    <svg className="w-6 h-6" viewBox="0 0 48 48">
        <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C12.955 4 4 12.955 4 24s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"></path>
        <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C16.318 4 9.656 8.337 6.306 14.691z"></path>
        <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"></path>
        <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C42.021 35.596 44 30.138 44 24c0-1.341-.138-2.65-.389-3.917z"></path>
    </svg>
);


export const LoginView: React.FC<LoginViewProps> = ({ onSignIn }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-soft-white dark:bg-dark-bg p-4 text-center">
      <img
        src="https://raw.githubusercontent.com/vita-lottie-characters/logOflash/e92390799d9a3294b8c1c801ba9100515f94ab72/WhatsApp%20Image%202025-08-30%20at%2020.08.03.jpeg"
        alt="Flash Study Logo"
        className="w-24 h-24 mb-6 rounded-lg shadow-md"
      />
      <h1 className="text-3xl md:text-4xl font-extrabold text-soft-black dark:text-soft-white mb-2">
        Bienvenido a Flash Study
      </h1>
      <p className="text-md md:text-lg text-dark-gray dark:text-gray-300 mb-8 max-w-md">
        Inicia sesión para transformar tus notas en herramientas de estudio interactivas con el poder de la IA.
      </p>
      <button
        onClick={onSignIn}
        className="flex items-center justify-center gap-3 px-6 py-4 bg-white dark:bg-dark-card border border-warm-gray dark:border-gray-600 text-soft-black dark:text-soft-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-pastel-blue"
      >
        <GoogleIcon />
        Iniciar Sesión con Google
      </button>
    </div>
  );
};
