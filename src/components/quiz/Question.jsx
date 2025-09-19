import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircleIcon, 
  XCircleIcon, 
  InformationCircleIcon 
} from '@heroicons/react/24/outline';

function Question({ 
  question, 
  questionIndex, 
  selectedAnswer, 
  onAnswerSelect, 
  showFeedback = false 
}) {
  const [showExplanation, setShowExplanation] = useState(false);

  const handleOptionClick = (optionIndex) => {
    onAnswerSelect(optionIndex);
    if (showFeedback) {
      setShowExplanation(true);
    }
  };

  const isCorrect = selectedAnswer === question.correct;
  const hasAnswered = selectedAnswer !== undefined;

  return (
    <div className="space-y-6">
      {/* Question text */}
      <div className="space-y-3">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0 w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
            <span className="text-sm font-semibold text-primary-700">
              {questionIndex + 1}
            </span>
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-medium text-primary-800 leading-relaxed">
              {question.question}
            </h3>
            {question.context && (
              <p className="text-sm text-primary-600 mt-2 italic">
                {question.context}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Question type indicator */}
      <div className="flex items-center space-x-2">
        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-700">
          {question.type === 'multiple_choice' ? 'Opción múltiple' : 
           question.type === 'true_false' ? 'Verdadero/Falso' : 
           question.type === 'fill_blank' ? 'Completar' : 'Pregunta'}
        </span>
        {question.difficulty && (
          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
            question.difficulty === 'easy' ? 'bg-green-100 text-green-700' :
            question.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' :
            'bg-red-100 text-red-700'
          }`}>
            {question.difficulty === 'easy' ? 'Fácil' :
             question.difficulty === 'medium' ? 'Medio' : 'Difícil'}
          </span>
        )}
      </div>

      {/* Options */}
      <div className="space-y-3">
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === index;
          const isCorrectOption = index === question.correct;
          const showCorrectAnswer = showFeedback && hasAnswered;
          
          let optionClass = 'quiz-option border-2 p-4 rounded-lg cursor-pointer transition-all duration-200 ';
          
          if (showCorrectAnswer) {
            if (isCorrectOption) {
              optionClass += 'quiz-option correct border-green-500 bg-green-50 ';
            } else if (isSelected && !isCorrectOption) {
              optionClass += 'quiz-option incorrect border-red-500 bg-red-50 ';
            } else {
              optionClass += 'border-primary-200 bg-gray-50 ';
            }
          } else if (isSelected) {
            optionClass += 'quiz-option selected border-primary-500 bg-primary-50 ';
          } else {
            optionClass += 'border-primary-200 bg-white hover:border-primary-300 hover:bg-primary-50 ';
          }

          return (
            <motion.button
              key={index}
              onClick={() => handleOptionClick(index)}
              disabled={showFeedback && hasAnswered}
              className={optionClass}
              whileHover={!showFeedback ? { scale: 1.02 } : {}}
              whileTap={!showFeedback ? { scale: 0.98 } : {}}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-center justify-between w-full text-left">
                <div className="flex items-start space-x-3 flex-1">
                  <div className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center text-sm font-medium ${
                    showCorrectAnswer
                      ? isCorrectOption 
                        ? 'border-green-500 bg-green-500 text-white'
                        : isSelected && !isCorrectOption
                        ? 'border-red-500 bg-red-500 text-white'
                        : 'border-gray-300 bg-gray-100'
                      : isSelected
                      ? 'border-primary-500 bg-primary-500 text-white'
                      : 'border-primary-300 bg-white'
                  }`}>
                    {String.fromCharCode(65 + index)}
                  </div>
                  <span className="text-primary-800 leading-relaxed">
                    {option}
                  </span>
                </div>

                {/* Feedback icons */}
                {showCorrectAnswer && (
                  <div className="flex-shrink-0 ml-3">
                    {isCorrectOption ? (
                      <CheckCircleIcon className="h-5 w-5 text-green-600" />
                    ) : isSelected ? (
                      <XCircleIcon className="h-5 w-5 text-red-600" />
                    ) : null}
                  </div>
                )}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Feedback and explanation */}
      {showFeedback && hasAnswered && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ duration: 0.3 }}
          className="space-y-4"
        >
          {/* Result indicator */}
          <div className={`flex items-center space-x-3 p-4 rounded-lg ${
            isCorrect 
              ? 'bg-green-50 border border-green-200' 
              : 'bg-red-50 border border-red-200'
          }`}>
            {isCorrect ? (
              <CheckCircleIcon className="h-6 w-6 text-green-600 flex-shrink-0" />
            ) : (
              <XCircleIcon className="h-6 w-6 text-red-600 flex-shrink-0" />
            )}
            <div className="flex-1">
              <p className={`font-medium ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
                {isCorrect ? '¡Correcto!' : 'Incorrecto'}
              </p>
              <p className={`text-sm ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                {isCorrect 
                  ? 'Has seleccionado la respuesta correcta.' 
                  : `La respuesta correcta era: ${question.options[question.correct]}`
                }
              </p>
            </div>
          </div>

          {/* Explanation */}
          {question.explanation && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <InformationCircleIcon className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <h4 className="font-medium text-blue-900 mb-1">Explicación</h4>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    {question.explanation}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Additional resources */}
          {question.resources && question.resources.length > 0 && (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-2">Para saber más:</h4>
              <ul className="space-y-1">
                {question.resources.map((resource, index) => (
                  <li key={index} className="text-sm text-gray-700">
                    <a 
                      href={resource.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 underline"
                    >
                      {resource.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>
      )}

      {/* Progress indicator */}
      {!showFeedback && (
        <div className="flex justify-center">
          <div className="text-xs text-primary-500">
            {hasAnswered ? 'Respuesta seleccionada ✓' : 'Selecciona una respuesta para continuar'}
          </div>
        </div>
      )}
    </div>
  );
}

export default Question;