import React from 'react';
import { BookOpenIcon, SparklesIcon, DownloadIcon } from './icons';

// Add this to handle the global jsPDF object from the CDN
declare global {
    interface Window {
      jspdf: any;
    }
}

interface HomeworkViewProps {
  problemStatement: string;
  solution: string | null;
  onGenerateFlashcards: () => void;
  onGenerateNeuroFlash: () => void;
  onGenerateSummary: () => void;
  onGenerateTest: () => void;
}

const ActionButton: React.FC<{ onClick: () => void; label: string }> = ({ onClick, label }) => (
    <button
        onClick={onClick}
        className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-intense-blue/10 dark:bg-intense-blue/20 text-intense-blue dark:text-pastel-blue font-semibold rounded-lg shadow-sm hover:bg-intense-blue/20 dark:hover:bg-intense-blue/30 transition-all duration-200 transform hover:scale-105"
    >
        <SparklesIcon className="w-5 h-5" />
        {label}
    </button>
);


export const HomeworkView: React.FC<HomeworkViewProps> = ({ problemStatement, solution, onGenerateFlashcards, onGenerateNeuroFlash, onGenerateSummary, onGenerateTest }) => {
  
  const handleDownloadPDF = () => {
    if (!solution || !window.jspdf || !problemStatement) return;
    
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    const margin = 15;
    const pageWidth = doc.internal.pageSize.getWidth();
    const textWidth = pageWidth - margin * 2;
    
    // Título (Enunciado del Problema)
    doc.setFontSize(18);
    doc.setFont("Helvetica", "bold");
    const titleLines = doc.splitTextToSize(problemStatement, textWidth);
    doc.text(titleLines, margin, margin + 5);
    
    // Calcular la posición inicial para la solución
    let cursorY = margin + 5 + (titleLines.length * 8) + 10; 

    // Texto de la Solución
    doc.setFontSize(12);
    doc.setFont("Helvetica", "normal");
    const solutionLines = doc.splitTextToSize(solution, textWidth);
    
    const lineHeight = 7;

    solutionLines.forEach((line: string) => {
        // Comprobar si hay salto de página
        if (cursorY > doc.internal.pageSize.getHeight() - margin) {
            doc.addPage();
            cursorY = margin;
        }
        doc.text(line, margin, cursorY);
        cursorY += lineHeight;
    });

    doc.save("flash-study-solucion.pdf");
  };

  if (!solution) {
    return (
      <div className="text-center text-dark-gray dark:text-gray-400 p-8 bg-white dark:bg-dark-card rounded-lg">
        <BookOpenIcon className="w-16 h-16 mx-auto mb-4 text-pastel-blue" />
        <h3 className="text-xl font-semibold mb-2 text-soft-black dark:text-soft-white">Solucionador de Tareas</h3>
        <p>Introduce tu pregunta o el enunciado de tu tarea en el campo de arriba y la IA generará una solución detallada para ti.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
        <div className="bg-white dark:bg-dark-card p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-soft-black dark:text-soft-white">Solución Generada</h2>
                 <button
                    onClick={handleDownloadPDF}
                    className="flex items-center gap-2 px-4 py-2 bg-mint-green text-soft-black font-semibold rounded-lg shadow hover:opacity-90 transition-opacity"
                    aria-label="Descargar como PDF"
                >
                    <DownloadIcon className="w-5 h-5" />
                    Descargar PDF
                </button>
            </div>
            <p className="text-dark-gray dark:text-gray-300 whitespace-pre-wrap leading-relaxed">{solution}</p>
        </div>
        
        <div className="bg-light-beige dark:bg-dark-card/50 p-6 rounded-lg shadow-inner">
            <h3 className="text-xl font-bold text-soft-black dark:text-soft-white mb-4 text-center">¿Qué quieres hacer ahora?</h3>
            <p className="text-center text-dark-gray dark:text-gray-400 mb-6">Convierte esta solución en material de estudio para dominar el tema.</p>
            <div className="flex flex-col md:flex-row gap-4">
                <ActionButton onClick={onGenerateFlashcards} label="Convertir en Flashcards" />
                <ActionButton onClick={onGenerateNeuroFlash} label="Convertir en NeuroFlashes" />
                <ActionButton onClick={onGenerateSummary} label="Generar Resumen" />
                <ActionButton onClick={onGenerateTest} label="Generar Examen" />
            </div>
        </div>
    </div>
  );
};