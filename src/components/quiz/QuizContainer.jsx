import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Question from './Question';
import Results from './Results';
import { 
  ClockIcon, 
  TrophyIcon, 
  ChevronLeftIcon,
  CheckCircleIcon 
} from '@heroicons/react/24/outline';

function QuizContainer({ questions, onComplete, onBack }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [startTime] = useState(Date.now());
  
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeElapsed(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);

    return () => clearInterval(timer);
  }, [startTime]);

  const handleAnswerSelect = (questionIndex, selectedAnswer) => {
    setAnswers(prev => ({
      ...prev,
      [questionIndex]: selectedAnswer
    }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleFinish = () => {
    const score = calculateScore();
    onComplete(score);
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach((question, index) => {
      if (answers[index] === question.correct) {
        correct++;
      }
    });
    return Math.round((correct / questions.length) * 100);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const isQuestionAnswered = (questionIndex) => {
    return answers.hasOwnProperty(questionIndex);
  };

  const allQuestionsAnswered = questions.every((_, index) => isQuestionAnswered(index));

  if (showResults) {
    return (
      <Results 
        questions={questions}
        answers={answers}
        score={calculateScore()}
        timeElapsed={timeElapsed}
        onFinish={handleFinish}
        onRetake={() => {
          setAnswers({});
          setCurrentQuestion(0);
          setShowResults(false);
        }}
      />
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-soft border border-primary-100 overflow-hidden">
      {/* Header */}
      <div className="bg-primary-600 text-white p-6">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-primary-100 hover:text-white transition-colors"
          >
            <ChevronLeftIcon className="h-4 w-4" />
            <span>Volver al contenido</span>
          </button>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <ClockIcon className="h-4 w-4" />
              <span className="font-mono">{formatTime(timeElapsed)}</span>
            </div>
            <div className="flex items-center space-x-2">
              <TrophyIcon className="h-4 w-4" />
              <span>Evaluación</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Evaluación del Tema</h2>
            <p className="text-primary-100">
              Pregunta {currentQuestion + 1} de {questions.length}
            </p>
          </div>
          
          <div className="text-right">
            <div className="text-sm text-primary-100 mb-1">Progreso</div>
            <div className="flex items-center space-x-2">
              <div className="w-24 bg-primary-700 rounded-full h-2 overflow-hidden">
                <div 
                  className="h-full bg-white transition-all duration-300"
                  style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                ></div>
              </div>
              <span className="text-sm font-medium">
                {Math.round(((currentQuestion + 1) / questions.length) * 100)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Progress indicators */}
      <div className="px-6 py-3 bg-primary-50 border-b border-primary-100">
        <div className="flex justify-center space-x-2">
          {questions.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentQuestion(index)}
              className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-medium transition-all ${
                index === currentQuestion
                  ? 'bg-primary-600 border-primary-600 text-white'
                  : isQuestionAnswered(index)
                  ? 'bg-green-100 border-green-500 text-green-700'
                  : 'bg-white border-primary-300 text-primary-600 hover:border-primary-400'
              }`}
            >
              {isQuestionAnswered(index) && index !== currentQuestion ? (
                <CheckCircleIcon className="h-4 w-4" />
              ) : (
                index + 1
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Question content */}
      <div className="p-6">
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Question
            question={questions[currentQuestion]}
            questionIndex={currentQuestion}
            selectedAnswer={answers[currentQuestion]}
            onAnswerSelect={(answer) => handleAnswerSelect(currentQuestion, answer)}
            showFeedback={false}
          />
        </motion.div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-primary-100">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              currentQuestion === 0
                ? 'text-primary-400 cursor-not-allowed'
                : 'text-primary-600 hover:text-primary-800 hover:bg-primary-50'
            }`}
          >
            <ChevronLeftIcon className="h-4 w-4" />
            <span>Anterior</span>
          </button>

          <div className="text-center">
            <p className="text-sm text-primary-600">
              {Object.keys(answers).length} de {questions.length} respondidas
            </p>
            {allQuestionsAnswered && (
              <p className="text-xs text-green-600 mt-1">
                ✓ Todas las preguntas respondidas
              </p>
            )}
          </div>

          {currentQuestion === questions.length - 1 ? (
            <button
              onClick={() => setShowResults(true)}
              disabled={!allQuestionsAnswered}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                allQuestionsAnswered
                  ? 'bg-green-600 text-white hover:bg-green-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Ver Resultados
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
            >
              Siguiente
            </button>
          )}
        </div>
      </div>

      {/* Quick review panel */}
      <div className="bg-primary-50 p-4 border-t border-primary-100">
        <div className="flex items-center justify-between text-sm">
          <span className="text-primary-600">Respuestas:</span>
          <div className="flex space-x-1">
            {questions.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full ${
                  isQuestionAnswered(index) 
                    ? 'bg-green-400' 
                    : 'bg-primary-200'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuizContainer;