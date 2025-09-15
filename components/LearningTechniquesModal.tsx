import React, { useState } from 'react';
import { ChevronDownIcon, SparklesIcon, BookOpenIcon } from './icons';

interface LearningTechniquesModalProps {
  onClose: () => void;
}

const techniquesData = [
  {
    title: 'Tarjetas',
    icon: '🎴',
    technique: 'Recuperación Activa (Active Recall)',
    effectiveness: 'Alta',
    color: 'bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-300',
    description: 'En lugar de leer pasivamente, las tarjetas te obligan a recuperar activamente la respuesta desde tu memoria. Este "esfuerzo" mental crea conexiones neuronales mucho más fuertes y duraderas, haciendo que el recuerdo sea más fácil en el futuro.',
  },
  {
    title: 'NeuroFlash',
    icon: '🧠',
    technique: 'Codificación Dual y Mnemotecnia Visual',
    effectiveness: 'Muy Alta',
    color: 'bg-purple-100 dark:bg-purple-900/50 text-purple-800 dark:text-purple-300',
    description: 'Al asociar un concepto (texto) con una imagen (emoji), creas dos rutas de recuerdo en tu cerebro. Nuestro cerebro procesa imágenes 60,000 veces más rápido que el texto, lo que potencia drásticamente la velocidad y la retención del aprendizaje.',
  },
  {
    title: 'Resúmenes',
    icon: '📄',
    technique: 'Aprendizaje Elaborativo y Síntesis',
    effectiveness: 'Media-Alta',
    color: 'bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-300',
    description: 'La IA identifica las ideas clave y las conecta en resúmenes de diferente nivel de detalle. Esto te ayuda a "elaborar" el conocimiento, entendiendo el panorama general y cómo se relacionan los conceptos, en lugar de memorizar datos aislados.',
  },
  {
    title: 'Exámenes',
    icon: '📝',
    technique: 'Efecto de Prueba (Testing Effect)',
    effectiveness: 'Alta',
    color: 'bg-yellow-100 dark:bg-yellow-900/50 text-yellow-800 dark:text-yellow-300',
    description: 'Poner a prueba tus conocimientos es una de las formas más potentes de solidificar la información. Simular un examen no solo revela tus puntos débiles, sino que también mejora la retención y reduce la ansiedad ante las pruebas reales.',
  },
  {
    title: 'Tareas',
    icon: <BookOpenIcon className="w-5 h-5" />,
    technique: 'Andamiaje Cognitivo y Modelado',
    effectiveness: 'Media',
    color: 'bg-red-100 dark:bg-red-900/50 text-red-800 dark:text-red-300',
    description: 'La IA no solo te da la respuesta, sino que te proporciona una solución estructurada. Esto actúa como un "andamiaje" que te guía, permitiéndote entender el proceso para resolver problemas similares por tu cuenta en el futuro.',
  },
];

const AccordionItem: React.FC<{ item: (typeof techniquesData)[0] }> = ({ item }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-warm-gray dark:border-gray-700">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center text-left p-4 hover:bg-warm-gray/50 dark:hover:bg-dark-bg/50 focus:outline-none"
            >
                <div className="flex items-center gap-4">
                    <span className="text-2xl">{item.icon}</span>
                    <span className="font-semibold text-soft-black dark:text-soft-white">{item.title}</span>
                </div>
                <div className="flex items-center gap-3">
                    <span className={`px-2 py-1 text-xs font-bold rounded-full ${item.color}`}>{item.effectiveness}</span>
                    <ChevronDownIcon className={`w-5 h-5 text-dark-gray dark:text-gray-400 transition-transform duration-300 ${isOpen ? 'transform rotate-180' : ''}`} />
                </div>
            </button>
            <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}
            >
                <div className="p-4 pt-0">
                    <div className="p-4 bg-warm-gray/40 dark:bg-dark-bg/40 rounded-lg">
                        <p className="font-semibold text-intense-blue dark:text-pastel-blue mb-2">{item.technique}</p>
                        <p className="text-sm text-dark-gray dark:text-gray-300 leading-relaxed">{item.description}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}


export const LearningTechniquesModal: React.FC<LearningTechniquesModalProps> = ({ onClose }) => {
  return (
    <div 
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-modal="true"
        role="dialog"
    >
      <div 
        className="relative bg-soft-white dark:bg-dark-card rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col m-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-4 border-b border-warm-gray dark:border-gray-700 flex-shrink-0">
          <div className="flex items-center gap-3">
            <SparklesIcon className="w-6 h-6 text-intense-blue" />
            <h2 className="text-xl font-bold text-soft-black dark:text-soft-white">La Ciencia Detrás de tu Aprendizaje</h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-warm-gray dark:hover:bg-dark-bg transition-colors" aria-label="Cerrar modal">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-dark-gray dark:text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="overflow-y-auto">
            {techniquesData.map(item => <AccordionItem key={item.title} item={item} />)}
        </div>
      </div>
    </div>
  );
};
