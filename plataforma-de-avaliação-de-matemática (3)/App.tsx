
import React, { useState, useMemo } from 'react';
import { mathQuestions } from './data/assessment';
import { SelectedAnswers } from './types';
import QuestionCard from './components/QuestionCard';
import ResultsCard from './components/ResultsCard';
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';

const App: React.FC = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<SelectedAnswers>({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  const totalQuestions = mathQuestions.length;
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;
  
  const totalPoints = useMemo(() => mathQuestions.reduce((acc, q) => acc + q.points, 0), []);

  const handleAnswerSelect = (questionId: number, answer: string) => {
    setSelectedAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    let finalScore = 0;
    mathQuestions.forEach(q => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        finalScore += q.points;
      }
    });
    setScore(finalScore);
    setShowResults(true);
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setShowResults(false);
    setScore(0);
  };
  
  const currentQuestion = mathQuestions[currentQuestionIndex];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 font-sans">
      <header className="w-full max-w-2xl mb-4">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-slate-800">Avaliação de Matemática</h1>
        <p className="text-center text-slate-500 mt-2">Teste seus conhecimentos e veja sua pontuação!</p>
      </header>
      
      <main className="w-full max-w-2xl">
        {!showResults ? (
          <div className="space-y-6">
            <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${progress}%`, transition: 'width 0.5s ease-in-out' }}></div>
            </div>
          
            <QuestionCard
              key={currentQuestion.id}
              question={currentQuestion}
              selectedAnswer={selectedAnswers[currentQuestion.id]}
              onAnswerSelect={handleAnswerSelect}
            />

            <div className="flex justify-between items-center">
              <button
                onClick={handlePrev}
                disabled={currentQuestionIndex === 0}
                className="flex items-center gap-2 bg-slate-200 text-slate-700 font-semibold py-2 px-4 rounded-lg hover:bg-slate-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ArrowLeft size={18} />
                Anterior
              </button>
              
              <span className="text-slate-500 font-medium">
                Questão {currentQuestionIndex + 1} de {totalQuestions}
              </span>

              {currentQuestionIndex < totalQuestions - 1 ? (
                <button
                  onClick={handleNext}
                  className="flex items-center gap-2 bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Próxima
                  <ArrowRight size={18} />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  className="flex items-center gap-2 bg-green-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
                >
                  Finalizar
                  <CheckCircle size={18} />
                </button>
              )}
            </div>
          </div>
        ) : (
          <ResultsCard
            questions={mathQuestions}
            selectedAnswers={selectedAnswers}
            score={score}
            totalPoints={totalPoints}
            onRestart={handleRestart}
          />
        )}
      </main>
      <footer className="mt-8 text-center text-sm text-slate-400">
        <p>Desenvolvido com React & Tailwind CSS.</p>
      </footer>
    </div>
  );
};

// Simple icon components to avoid a full library dependency for this small project
// In a real project, you would use a library like lucide-react
const LucideIcon = ({ children, size = 24, strokeWidth = 2, ...props }: any) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {children}
    </svg>
  );
  
const ArrowLeft = (props: any) => (
    <LucideIcon {...props}>
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </LucideIcon>
  );
  
const ArrowRight = (props: any) => (
    <LucideIcon {...props}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </LucideIcon>
  );
  
const CheckCircle = (props: any) => (
    <LucideIcon {...props}>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </LucideIcon>
);


export default App;
