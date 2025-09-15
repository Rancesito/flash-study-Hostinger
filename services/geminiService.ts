import { GoogleGenAI, Type } from "@google/genai";
import { Flashcard, Summary, TestQuestion } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const model = 'gemini-2.5-flash';

export const generateSolution = async (problem: string): Promise<string> => {
    const response = await ai.models.generateContent({
      model,
      contents: `Proporciona una solución clara, precisa y profesional para la siguiente tarea o pregunta. Estructura la respuesta de manera lógica y fácil de entender.

      Tarea/Pregunta: """${problem}"""`
    });
    return response.text;
  };

export const generateFlashcardsFromText = async (text: string): Promise<Flashcard[]> => {
  const response = await ai.models.generateContent({
    model,
    contents: `Basado en el siguiente texto, genera un conjunto de tarjetas de memoria (flashcards). Cada tarjeta debe tener una pregunta clara y una respuesta concisa.

    Texto: """${text}"""`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            question: {
              type: Type.STRING,
              description: 'La pregunta para la tarjeta de memoria.'
            },
            answer: {
              type: Type.STRING,
              description: 'La respuesta a la pregunta.'
            },
          },
          required: ["question", "answer"]
        }
      }
    }
  });

  try {
    const jsonString = response.text.trim();
    const flashcards = JSON.parse(jsonString);
    return flashcards as Flashcard[];
  } catch (e) {
    console.error("Failed to parse flashcards JSON:", e);
    throw new Error("La IA devolvió un formato no válido para las tarjetas de memoria.");
  }
};

export const generateFlashcardsFromIdea = async (topic: string): Promise<Flashcard[]> => {
    const response = await ai.models.generateContent({
      model,
      contents: `Genera un conjunto de tarjetas de memoria (flashcards) sobre el siguiente tema: "${topic}". Asegúrate de que las preguntas sean claras y las respuestas concisas y directas. El objetivo es crear material de estudio efectivo.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: {
                type: Type.STRING,
                description: 'La pregunta para la tarjeta de memoria.'
              },
              answer: {
                type: Type.STRING,
                description: 'La respuesta a la pregunta.'
              },
            },
            required: ["question", "answer"]
          }
        }
      }
    });
  
    try {
      const jsonString = response.text.trim();
      const flashcards = JSON.parse(jsonString);
      return flashcards as Flashcard[];
    } catch (e) {
      console.error("Failed to parse flashcards JSON:", e);
      throw new Error("La IA devolvió un formato no válido para las tarjetas de memoria.");
    }
  };

export const generateNeuroFlashFromText = async (text: string): Promise<Flashcard[]> => {
  const response = await ai.models.generateContent({
    model,
    contents: `Basado en el siguiente texto, genera un conjunto de tarjetas de memoria (flashcards). Cada tarjeta debe tener una pregunta clara, una respuesta concisa y una 'visualHint' (pista visual). La 'visualHint' DEBE ser un único emoji que represente conceptualmente la respuesta para mejorar la retención de memoria.

    Texto: """${text}"""`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING, description: 'La pregunta para la tarjeta de memoria.' },
            answer: { type: Type.STRING, description: 'La respuesta a la pregunta.' },
            visualHint: { type: Type.STRING, description: 'Un único emoji que representa visualmente la respuesta.' },
          },
          required: ["question", "answer", "visualHint"]
        }
      }
    }
  });

  try {
    const jsonString = response.text.trim();
    return JSON.parse(jsonString) as Flashcard[];
  } catch (e) {
    console.error("Failed to parse NeuroFlash JSON:", e);
    throw new Error("La IA devolvió un formato no válido para las NeuroFlashes.");
  }
};

export const generateNeuroFlashFromIdea = async (topic: string): Promise<Flashcard[]> => {
    const response = await ai.models.generateContent({
      model,
      contents: `Genera un conjunto de tarjetas de memoria (flashcards) sobre el siguiente tema: "${topic}". Cada tarjeta debe tener una pregunta clara, una respuesta concisa y una 'visualHint' (pista visual). La 'visualHint' DEBE ser un único emoji que represente conceptualmente la respuesta para mejorar la retención de memoria.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING, description: 'La pregunta para la tarjeta de memoria.' },
              answer: { type: Type.STRING, description: 'La respuesta a la pregunta.' },
              visualHint: { type: Type.STRING, description: 'Un único emoji que representa visualmente la respuesta.' },
            },
            required: ["question", "answer", "visualHint"]
          }
        }
      }
    });
  
    try {
      const jsonString = response.text.trim();
      return JSON.parse(jsonString) as Flashcard[];
    } catch (e) {
      console.error("Failed to parse NeuroFlash JSON:", e);
      throw new Error("La IA devolvió un formato no válido para las NeuroFlashes.");
    }
  };

export const generateSummaries = async (text: string): Promise<Summary> => {
    const summaryPrompt = (level: string) => `Proporciona un resumen de nivel ${level} del siguiente texto: """${text}"""`;

    const briefPromise = ai.models.generateContent({ model, contents: summaryPrompt('súper breve, solo la idea principal')});
    const mediumPromise = ai.models.generateContent({ model, contents: summaryPrompt('de longitud media, cubriendo los conceptos principales')});
    const detailedPromise = ai.models.generateContent({ model, contents: summaryPrompt('detallado, incluyendo puntos de apoyo importantes')});

    const [briefResponse, mediumResponse, detailedResponse] = await Promise.all([briefPromise, mediumPromise, detailedPromise]);

    return {
        brief: briefResponse.text,
        medium: mediumResponse.text,
        detailed: detailedResponse.text,
    };
};

export const generateTestFromText = async (text: string, numQuestions: number = 10): Promise<TestQuestion[]> => {
    const response = await ai.models.generateContent({
        model,
        contents: `Crea un examen de práctica de ${numQuestions} preguntas a partir del texto proporcionado. Incluye una mezcla de preguntas de opción múltiple (mcq), verdadero/falso (tf) y rellenar el espacio en blanco (fill). Para las preguntas de 'rellenar', la pregunta debe contener '[BLANCO]' donde va la respuesta.

        Texto: """${text}"""`,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        question: { type: Type.STRING, description: "El texto de la pregunta. Para rellenar el espacio en blanco, usa '[BLANCO]' para la palabra que falta." },
                        type: { type: Type.STRING, description: "Tipo de pregunta: 'mcq', 'tf', o 'fill'." },
                        options: { 
                            type: Type.ARRAY, 
                            items: { type: Type.STRING },
                            description: "Un arreglo de opciones para preguntas 'mcq'. No debe estar presente para otros tipos."
                        },
                        correctAnswer: { type: Type.STRING, description: "La respuesta correcta. Para 'tf', debe ser 'Verdadero' o 'Falso'." },
                    },
                    required: ["question", "type", "correctAnswer"]
                }
            }
        }
    });

    try {
        const jsonString = response.text.trim();
        const test = JSON.parse(jsonString);
        return test as TestQuestion[];
    } catch (e) {
        console.error("Failed to parse test JSON:", e);
        throw new Error("La IA devolvió un formato no válido para el examen.");
    }
};

export const generateTestFromIdea = async (topic: string, numQuestions: number = 10): Promise<TestQuestion[]> => {
    const response = await ai.models.generateContent({
        model,
        contents: `Crea un examen de práctica de ${numQuestions} preguntas sobre el siguiente tema: "${topic}". Incluye una mezcla de preguntas de opción múltiple (mcq), verdadero/falso (tf) y rellenar el espacio en blanco (fill). Para las preguntas de 'rellenar', la pregunta debe contener '[BLANCO]' donde va la respuesta.`,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        question: { type: Type.STRING, description: "El texto de la pregunta. Para rellenar el espacio en blanco, usa '[BLANCO]' para la palabra que falta." },
                        type: { type: Type.STRING, description: "Tipo de pregunta: 'mcq', 'tf', o 'fill'." },
                        options: { 
                            type: Type.ARRAY, 
                            items: { type: Type.STRING },
                            description: "Un arreglo de opciones para preguntas 'mcq'. No debe estar presente para otros tipos."
                        },
                        correctAnswer: { type: Type.STRING, description: "La respuesta correcta. Para 'tf', debe ser 'Verdadero' o 'Falso'." },
                    },
                    required: ["question", "type", "correctAnswer"]
                }
            }
        }
    });

    try {
        const jsonString = response.text.trim();
        const test = JSON.parse(jsonString);
        return test as TestQuestion[];
    } catch (e) {
        console.error("Failed to parse test JSON:", e);
        throw new Error("La IA devolvió un formato no válido para el examen.");
    }
};