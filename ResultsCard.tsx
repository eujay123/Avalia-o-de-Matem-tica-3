
import React from 'react';
import { Question, SelectedAnswers } from '../types';

interface ResultsCardProps {
  questions: Question[];
  selectedAnswers: SelectedAnswers;
  score: number;
  totalPoints: number;
  onRestart: () => void;
}

const ResultsCard: React.FC<ResultsCardProps> = ({ questions, selectedAnswers, score, totalPoints, onRestart }) => {
  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg w-full">
      <h2 className="text-3xl font-bold text-center text-slate-800 mb-2">Avaliação Concluída!</h2>
      <p className="text-center text-lg text-slate-600 mb-6">Sua pontuação final é:</p>
      <div className="text-center mb-8">
        <span className="text-6xl font-bold text-blue-600">{score}</span>
        <span className="text-2xl text-slate-500"> / {totalPoints}</span>
      </div>

      <div className="space-y-6 mb-8">
        <h3 className="text-xl font-semibold text-slate-800 border-b pb-2">Revisão das Respostas</h3>
        {questions.map((q) => {
          const userAnswer = selectedAnswers[q.id];
          const isCorrect = userAnswer === q.correctAnswer;
          if (isCorrect) return null;

          return (
            <div key={q.id} className="p-4 rounded-lg border border-red-200 bg-red-50">
              <p className="font-semibold text-slate-800 mb-2">{q.id}. {q.question}</p>
              <p className="text-sm text-red-700"><strong>Sua resposta:</strong> {q.options[userAnswer] || "Não respondida"}</p>
              <p className="text-sm text-green-700"><strong>Resposta correta:</strong> {q.options[q.correctAnswer]}</p>
              <p className="mt-3 text-sm text-slate-600 bg-slate-100 p-2 rounded">
                <strong>Explicação:</strong> {q.explanation}
              </p>
            </div>
          );
        })}
      </div>

      <button
        onClick={onRestart}
        className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-300 shadow-md"
      >
        Tentar Novamente
      </button>
    </div>
  );
};

export default ResultsCard;
