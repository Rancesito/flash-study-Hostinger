import React from 'react';
import { StarIcon, InfinityIcon, CheckCircleIcon } from './icons';

interface PremiumViewProps {
    redirectMessage?: string | null;
    isPremium?: boolean;
}

const BenefitCard: React.FC<{ title: string; description: string; }> = ({ title, description }) => (
    <div className="flex items-start gap-4 p-4 bg-white/5 dark:bg-dark-bg/30 rounded-lg backdrop-blur-sm">
        <div className="flex-shrink-0">
            <InfinityIcon className="w-8 h-8 text-mustard-yellow animate-glow" />
        </div>
        <div>
            <h4 className="font-bold text-soft-white">{title}</h4>
            <p className="text-gray-300 dark:text-gray-400 text-sm">{description}</p>
        </div>
    </div>
);


export const PremiumView: React.FC<PremiumViewProps> = ({ redirectMessage, isPremium }) => {
    
    const handleSubscribeClick = () => {
        window.open('https://www.mercadopago.com.mx/subscriptions/checkout?preapproval_plan_id=1f9610eb39b042b7a04daa2161ef6d77', '_blank', 'noopener,noreferrer');
    };

    const benefits = [
        {
            title: "Generaciones Ilimitadas",
            description: "Crea sin parar: Flashcards, resúmenes y exámenes ilimitados. ¡Libera tu creatividad de estudio!"
        },
        {
            title: "Modelos de IA Avanzados",
            description: "Inteligencia Superior: Resúmenes y preguntas más precisas para un aprendizaje sin errores."
        },
        {
            title: "Exporta a PDF",
            description: "Estudia Offline: Descarga y exporta tus materiales. ¡Accede a tu conocimiento en cualquier lugar!"
        },
        {
            title: "Soporte Prioritario",
            description: "Tu Éxito es Nuestra Prioridad: Recibe ayuda dedicada cuando la necesites. ¡Estamos aquí para ti!"
        }
    ];
    
    if (isPremium) {
        return (
            <div className="flex justify-center items-center p-4">
                <div className="max-w-2xl w-full bg-gradient-to-br from-gray-800 to-dark-card rounded-2xl shadow-2xl p-8 space-y-6 text-center border border-mustard-yellow/50">
                    <CheckCircleIcon className="w-16 h-16 mx-auto text-mustard-yellow" />
                    <h1 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-soft-white to-mustard-yellow">
                        ¡Tu Suscripción Premium está Activa!
                    </h1>
                    <p className="text-lg text-pastel-blue dark:text-gray-300">
                        Gracias por ser parte de Flash Study Premium. Ahora tienes acceso ilimitado a todas las herramientas para potenciar tu aprendizaje.
                    </p>
                    <div className="pt-4">
                         <button
                            disabled
                            className="w-full max-w-sm flex items-center justify-center gap-3 px-6 py-4 bg-gray-600 text-gray-400 font-bold text-lg rounded-lg shadow-inner cursor-not-allowed"
                        >
                            <StarIcon className="w-6 h-6" />
                            Suscripción Activa
                        </button>
                    </div>
                </div>
            </div>
        );
    }


    return (
        <div className="flex justify-center items-center p-4">
            <div className="max-w-2xl w-full bg-gradient-to-br from-gray-800 to-dark-card rounded-2xl shadow-2xl p-8 space-y-8 transform transition-all hover:scale-[1.01] duration-300 border border-gray-700">
                
                {redirectMessage && (
                    <div className="bg-mustard-yellow/10 border border-mustard-yellow/50 text-mustard-yellow p-4 rounded-lg text-center shadow-inner">
                        <p className="font-semibold">{redirectMessage}</p>
                    </div>
                )}
                
                <div className="text-center space-y-3">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-soft-white to-mustard-yellow">
                        Desbloquea el Poder Ilimitado de tu Estudio
                    </h1>
                    <p className="text-lg text-pastel-blue dark:text-gray-300">
                        Estudia más inteligente, no más difícil. Acceso total a la IA que transforma tu aprendizaje.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-4 bg-black/20 p-3 rounded-lg">
                    <span className="text-sm text-gray-400">Plan Gratuito: 5 creaciones/día</span>
                    <span className="bg-mustard-yellow/20 text-mustard-yellow text-sm font-semibold px-3 py-1 rounded-full text-center">
                        ¡Potencia ilimitada por solo un café al día!
                    </span>
                </div>

                <div className="text-center flex flex-col justify-center items-center space-y-4">
                    <div>
                        <span className="text-7xl font-bold text-white">$317</span>
                        <span className="text-2xl text-gray-400">MXN / Mes</span>
                    </div>
                    <p className="text-sm text-gray-400 -mt-2">(equivalente a ~$17 USD)</p>
                    
                    <button
                        onClick={handleSubscribeClick}
                        className="w-full max-w-sm flex items-center justify-center gap-3 px-6 py-4 bg-mustard-yellow text-soft-black font-bold text-lg rounded-lg shadow-lg hover:bg-yellow-400 transition-all duration-300 transform hover:scale-105 animate-glow"
                    >
                        <StarIcon className="w-6 h-6" />
                        ¡Empieza a Estudiar Sin Límites Ahora!
                    </button>
                    
                    <p className="text-sm font-semibold text-red-400">
                        ¡Últimos días! Oferta de lanzamiento por tiempo limitado. ¡No te quedes fuera!
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                    {benefits.map(benefit => (
                        <BenefitCard key={benefit.title} title={benefit.title} description={benefit.description} />
                    ))}
                </div>
                
                <p className="text-center text-md text-gray-400 pt-4">
                    Únete a más de <span className="font-bold text-white">2500 estudiantes</span> que ya están transformando su estudio con Flash Study.
                </p>
            </div>
        </div>
    );
};