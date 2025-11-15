
import React from 'react';
import { Question } from '../types';

interface QuestionCardProps {
  question: Question;
  selectedAnswer: string | undefined;
  onAnswerSelect: (questionId: number, answer: string) => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, selectedAnswer, onAnswerSelect }) => {
  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg w-full transform transition-transform duration-500">
      <p className="text-lg md:text-xl font-semibold text-slate-800 mb-6">{question.id}. {question.question}</p>
      <div className="space-y-4">
        {Object.entries(question.options).map(([key, value]) => {
          const isSelected = selectedAnswer === key;
          return (
            <button
              key={key}
              onClick={() => onAnswerSelect(question.id, key)}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ease-in-out
                ${isSelected
                  ? 'bg-blue-500 border-blue-600 text-white shadow-md'
                  : 'bg-slate-50 hover:bg-blue-100 border-slate-200 text-slate-700'
                }`}
            >
              <span className={`font-bold mr-3 py-1 px-3 rounded-md ${isSelected ? 'bg-white text-blue-600' : 'bg-slate-200'}`}>{key.toUpperCase()}</span>
              {value}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuestionCard;
