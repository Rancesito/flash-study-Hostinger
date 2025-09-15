import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { InputSection } from './components/InputSection';
import { FlashcardsView } from './components/FlashcardsView';
import { SummariesView } from './components/SummariesView';
import { TestView } from './components/TestView';
import { HomeView } from './components/HomeView';
import { PremiumView } from './components/PremiumView';
import { HomeworkView } from './components/HomeworkView';
import { LoginView } from './components/LoginView';
import { LearningTechniquesModal } from './components/LearningTechniquesModal';
import { AppView, Flashcard, Summary, TestQuestion, UserData } from './types';
import { useDarkMode } from './hooks/useDarkMode';
import { generateFlashcardsFromText, generateFlashcardsFromIdea, generateSummaries, generateTestFromText, generateTestFromIdea, generateSolution, generateNeuroFlashFromText, generateNeuroFlashFromIdea } from './services/geminiService';
import { Spinner } from './components/Spinner';
import { auth, db, googleProvider, firestore, type User } from './firebase';


// --- Modo de Desarrollador ---
// Ponlo en 'true' para saltar el inicio de sesión y usar datos de prueba.
// Ponlo en 'false' para activar la autenticación real con Firebase.
const DEV_MODE_SKIP_LOGIN = false;
// --------------------------


const DAILY_CREDIT_LIMIT = 5;

const getTodayDateString = (): string => {
  const today = new Date();
  return today.toISOString().split('T')[0]; // YYYY-MM-DD
};

// Datos de prueba para el modo de desarrollador
const mockDevUser: User | null = DEV_MODE_SKIP_LOGIN ? ({
    uid: 'dev-user-01',
    displayName: 'Dev User',
    email: 'dev@flashstudy.io',
    photoURL: `https://api.dicebear.com/8.x/initials/svg?seed=Dev%20User`,
} as User) : null;

const mockDevUserData: UserData | null = DEV_MODE_SKIP_LOGIN ? {
    email: 'dev@flashstudy.io',
    isPremium: false,
    credits: DAILY_CREDIT_LIMIT,
    lastUsedDate: getTodayDateString(),
} : null;


const App: React.FC = () => {
  const [isDarkMode, toggleDarkMode] = useDarkMode();
  const [activeView, setActiveView] = useState<AppView>(AppView.Home);
  const [sourceText, setSourceText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [premiumRedirectMessage, setPremiumRedirectMessage] = useState<string | null>(null);
  const [isLearningTechniquesModalOpen, setIsLearningTechniquesModalOpen] = useState(false);

  const [user, setUser] = useState<User | null>(mockDevUser);
  const [userData, setUserData] = useState<UserData | null>(mockDevUserData);
  const [authLoading, setAuthLoading] = useState<boolean>(!DEV_MODE_SKIP_LOGIN);


  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
  const [summaries, setSummaries] = useState<Summary | null>(null);
  const [testQuestions, setTestQuestions] = useState<TestQuestion[]>([]);
  const [solution, setSolution] = useState<string | null>(null);
  
  useEffect(() => {
    if (DEV_MODE_SKIP_LOGIN) {
        setAuthLoading(false);
        return;
    }

    const unsubscribe = auth.onAuthStateChanged(async (currentUser) => {
      setAuthLoading(true);
      if (currentUser) {
        setUser(currentUser);
        const userDocRef = db.collection('users').doc(currentUser.uid);
        const docSnap = await userDocRef.get();

        if (docSnap.exists) {
          const data = docSnap.data() as UserData;
          const today = getTodayDateString();
          if (data.lastUsedDate !== today) {
            await userDocRef.update({
              credits: DAILY_CREDIT_LIMIT,
              lastUsedDate: today,
            });
            setUserData({ ...data, credits: DAILY_CREDIT_LIMIT, lastUsedDate: today });
          } else {
            setUserData(data);
          }
        } else {
          const newUser: UserData = {
            email: currentUser.email || '',
            isPremium: false,
            credits: DAILY_CREDIT_LIMIT,
            lastUsedDate: getTodayDateString(),
          };
          await userDocRef.set(newUser);
          setUserData(newUser);
        }
      } else {
        setUser(null);
        setUserData(null);
      }
      setAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);
  
  const handleSignIn = async () => {
    if (DEV_MODE_SKIP_LOGIN) {
        alert("El inicio de sesión está desactivado en modo desarrollador. Refresca la página para volver a entrar como usuario de prueba.");
        return;
    }
    try {
        await auth.signInWithPopup(googleProvider);
    } catch (error) {
        console.error("Error signing in with Google", error);
        setError("No se pudo iniciar sesión. Por favor, inténtalo de nuevo.");
    }
  };

  const handleSignOut = async () => {
      if (DEV_MODE_SKIP_LOGIN) {
        // En modo desarrollador, esto te "desloguea" hasta que refresques la página.
        // Para probar el flujo de login real, pon DEV_MODE_SKIP_LOGIN en 'false'.
        setUser(null);
        return;
      }
      try {
          await auth.signOut();
      } catch (error) {
          console.error("Error signing out", error);
      }
  };

  const useCredit = async (): Promise<boolean> => {
    if (user && userData) {
      if (userData.isPremium) return true;
      if (userData.credits > 0) {
        const userDocRef = db.collection('users').doc(user.uid);
        await userDocRef.update({ credits: firestore.FieldValue.increment(-1) });
        setUserData(prev => prev ? { ...prev, credits: prev.credits - 1 } : null);
        return true;
      }
    }
    return false;
  };


  const handleGeneration = useCallback(async (params?: { mode?: 'idea'; content?: string; numQuestions?: number }) => {
    const supportsIdeaMode = activeView === AppView.Flashcards || activeView === AppView.Tests || activeView === AppView.NeuroFlash;
    const isIdeaMode = supportsIdeaMode && params?.mode === 'idea';
    const ideaContent = params?.content || '';

    if (!isIdeaMode && !sourceText.trim()) {
      setError('Por favor, introduce algún texto para generar materiales de estudio.');
      return;
    }
     if (isIdeaMode && !ideaContent.trim()) {
       const materialType = activeView === AppView.Tests ? 'el examen' : 'las tarjetas';
      setError(`Por favor, introduce una idea para generar ${materialType}.`);
      return;
    }
    
    if (!(await useCredit())) {
      setPremiumRedirectMessage('¡Has agotado tus créditos! Desbloquea generaciones ilimitadas con Premium.');
      setActiveView(AppView.Premium);
      return;
    }

    setIsLoading(true);
    setError(null);
    setFlashcards([]);
    setSummaries(null);
    setTestQuestions([]);
    setSolution(null);

    try {
      if (activeView === AppView.Flashcards) {
        const generatedFlashcards = isIdeaMode
          ? await generateFlashcardsFromIdea(ideaContent)
          : await generateFlashcardsFromText(sourceText);
        setFlashcards(generatedFlashcards);
      } else if (activeView === AppView.NeuroFlash) {
        const generatedFlashcards = isIdeaMode
          ? await generateNeuroFlashFromIdea(ideaContent)
          : await generateNeuroFlashFromText(sourceText);
        setFlashcards(generatedFlashcards);
      } else if (activeView === AppView.Summaries) {
        const generatedSummaries = await generateSummaries(sourceText);
        setSummaries(generatedSummaries);
      } else if (activeView === AppView.Tests) {
        const numQuestions = params?.numQuestions;
        const generatedTest = isIdeaMode
          ? await generateTestFromIdea(ideaContent, numQuestions)
          : await generateTestFromText(sourceText, numQuestions);
        setTestQuestions(generatedTest);
      } else if (activeView === AppView.Homework) {
        const generatedSolution = await generateSolution(sourceText);
        setSolution(generatedSolution);
      }
    } catch (err) {
      console.error(err);
      setError('Ocurrió un error al comunicarse con la IA. Por favor, inténtalo de nuevo.');
    } finally {
      setIsLoading(false);
    }
  }, [sourceText, activeView, user, userData]);

  const resetState = () => {
    setFlashcards([]);
    setSummaries(null);
    setTestQuestions([]);
    setSolution(null);
    setError(null);
  };

  const handleViewChange = (view: AppView) => {
    if (view !== AppView.Premium) {
        setPremiumRedirectMessage(null);
    }
    setActiveView(view);
    resetState();
  };
  
  async function generateFromSolution<T>(
    generator: (text: string) => Promise<T>,
    setter: (data: T) => void,
    targetView: AppView,
    errorMsg: string
  ) {
    if (!solution) return;

    if (!(await useCredit())) {
        setPremiumRedirectMessage('¡Has agotado tus créditos! Convierte esta solución en material de estudio con Premium.');
        setActiveView(AppView.Premium);
        return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const result = await generator(solution);
      setter(result);
      setActiveView(targetView);
    } catch (err) {
      console.error(err);
      setError(errorMsg);
    } finally {
      setIsLoading(false);
    }
  }

  const renderContent = () => {
    if (isLoading) {
      return <div className="flex justify-center items-center h-64"><Spinner /></div>;
    }
    if (error) {
      return <div className="text-center text-red-500 p-4 bg-red-100 dark:bg-red-900/50 rounded-lg">{error}</div>;
    }

    switch (activeView) {
      case AppView.Flashcards:
      case AppView.NeuroFlash:
        return <FlashcardsView flashcards={flashcards} setFlashcards={setFlashcards} />;
      case AppView.Summaries:
        return <SummariesView summaries={summaries} />;
      case AppView.Tests:
        return <TestView questions={testQuestions} />;
      case AppView.Homework:
        return <HomeworkView
          problemStatement={sourceText}
          solution={solution}
          onGenerateFlashcards={() => generateFromSolution(generateFlashcardsFromText, setFlashcards, AppView.Flashcards, 'Error al generar tarjetas desde la solución.')}
          onGenerateNeuroFlash={() => generateFromSolution(generateNeuroFlashFromText, setFlashcards, AppView.NeuroFlash, 'Error al generar NeuroFlashes desde la solución.')}
          onGenerateSummary={() => generateFromSolution(generateSummaries, setSummaries, AppView.Summaries, 'Error al generar resumen desde la solución.')}
          onGenerateTest={() => generateFromSolution(generateTestFromText, setTestQuestions, AppView.Tests, 'Error al generar examen desde la solución.')}
        />;
      case AppView.Premium:
        return <PremiumView redirectMessage={premiumRedirectMessage} isPremium={!!userData?.isPremium} />;
      default:
        return (
          <HomeView onStart={() => handleViewChange(AppView.Flashcards)} />
        );
    }
  };

  const FullScreenSpinner = () => (
      <div className="flex justify-center items-center h-screen bg-soft-white dark:bg-dark-bg">
          <Spinner />
      </div>
  );

  if (authLoading) {
      return <FullScreenSpinner />;
  }

  if (!user) {
      return <LoginView onSignIn={handleSignIn} />;
  }

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 text-soft-black dark:text-gray-200`}>
      <div className="bg-soft-white dark:bg-dark-bg">
        <Header 
            activeView={activeView} 
            setActiveView={handleViewChange} 
            credits={userData?.credits}
            isPremium={!!userData?.isPremium}
            user={user}
            onSignIn={handleSignIn}
            onSignOut={handleSignOut}
            onOpenLearningModal={() => setIsLearningTechniquesModalOpen(true)}
            isDarkMode={isDarkMode}
            toggleDarkMode={toggleDarkMode}
        />
        <main className="container mx-auto p-4 md:p-8">
          {activeView !== AppView.Home && activeView !== AppView.Premium && (
            <InputSection
              sourceText={sourceText}
              setSourceText={setSourceText}
              onGenerate={handleGeneration}
              isLoading={isLoading}
              activeView={activeView}
              credits={userData?.credits ?? 0}
              isPremium={!!userData?.isPremium}
              setActiveView={handleViewChange}
            />
          )}
          <div className="mt-8">
            {renderContent()}
          </div>
        </main>
      </div>
      {isLearningTechniquesModalOpen && (
          <LearningTechniquesModal onClose={() => setIsLearningTechniquesModalOpen(false)} />
      )}
    </div>
  );
};

export default App;