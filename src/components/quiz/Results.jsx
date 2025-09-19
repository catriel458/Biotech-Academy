import React from 'react';
import { motion } from 'framer-motion';
import Question from './Question';
import { 
  TrophyIcon, 
  ClockIcon, 
  ChartBarIcon, 
  CheckCircleIcon,
  XCircleIcon,
  ArrowPathIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';

function Results({ questions, answers, score, timeElapsed, onFinish, onRetake }) {
  const correctAnswers = questions.filter((q, index) => answers[index] === q.correct).length;
  const totalQuestions = questions.length;
  
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBg = (score) => {
    if (score >= 90) return 'from-green-500 to-green-600';
    if (score >= 70) return 'from-yellow-500 to-yellow-600';
    return 'from-red-500 to-red-600';
  };

  const getScoreMessage = (score) => {
    if (score >= 90) return { title: '¡Excelente!', message: 'Dominas perfectamente este tema.' };
    if (score >= 70) return { title: '¡Buen trabajo!', message: 'Tienes una comprensión sólida del tema.' };
    if (score >= 50) return { title: 'Necesitas repasar', message: 'Revisa algunos conceptos antes de continuar.' };
    return { title: 'Repasa el contenido', message: 'Te recomendamos revisar el tema completo.' };
  };

  const scoreMessage = getScoreMessage(score);

  return (
    <div className="space-y-6">
      {/* Score Header */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`bg-gradient-to-r ${getScoreBg(score)} rounded-xl p-8 text-white text-center`}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="mb-4"
        >
          <TrophyIcon className="h-16 w-16 mx-auto mb-4 opacity-90" />
        </motion.div>
        
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-3xl font-bold mb-2">{scoreMessage.title}</h2>
          <p className="text-xl mb-4">{scoreMessage.message}</p>
          
          <div className="text-5xl font-bold mb-2">
            {score}%
          </div>
          <p className="text-lg opacity-90">
            {correctAnswers} de {totalQuestions} respuestas correctas
          </p>
        </motion.div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-lg p-6 shadow-soft border border-primary-100"
        >
          <div className="flex items-center justify-between mb-4">
            <ChartBarIcon className="h-8 w-8 text-primary-600" />
            <span className={`text-2xl font-bold ${getScoreColor(score)}`}>
              {score}%
            </span>
          </div>
          <p className="text-primary-700 font-medium">Puntuación Final</p>
          <p className="text-sm text-primary-500">
            {correctAnswers} correctas de {totalQuestions}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white rounded-lg p-6 shadow-soft border border-primary-100"
        >
          <div className="flex items-center justify-between mb-4">
            <ClockIcon className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold text-blue-600">
              {formatTime(timeElapsed)}
            </span>
          </div>
          <p className="text-primary-700 font-medium">Tiempo Total</p>
          <p className="text-sm text-primary-500">
            {Math.round(timeElapsed / totalQuestions)}s promedio por pregunta
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-white rounded-lg p-6 shadow-soft border border-primary-100"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex space-x-1">
              <CheckCircleIcon className="h-6 w-6 text-green-600" />
              <XCircleIcon className="h-6 w-6 text-red-600" />
            </div>
            <span className="text-2xl font-bold text-primary-800">
              {Math.round((correctAnswers / totalQuestions) * 100)}%
            </span>
          </div>
          <p className="text-primary-700 font-medium">Precisión</p>
          <p className="text-sm text-primary-500">
            {totalQuestions - correctAnswers} incorrectas
          </p>
        </motion.div>
      </div>

      {/* Action buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="flex flex-col sm:flex-row gap-4 justify-center"
      >
        <button
          onClick={onRetake}
          className="flex items-center justify-center space-x-2 px-6 py-3 bg-white border-2 border-primary-600 text-primary-600 rounded-lg hover:bg-primary-50 transition-colors font-medium"
        >
          <ArrowPathIcon className="h-5 w-5" />
          <span>Repetir Evaluación</span>
        </button>

        <button
          onClick={onFinish}
          className="flex items-center justify-center space-x-2 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
        >
          <span>Continuar</span>
          <ArrowRightIcon className="h-5 w-5" />
        </button>
      </motion.div>

      {/* Detailed Review */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="bg-white rounded-xl shadow-soft border border-primary-100 p-6"
      >
        <h3 className="text-xl font-semibold text-primary-800 mb-6">
          Revisión Detallada
        </h3>

        <div className="space-y-8">
          {questions.map((question, index) => {
            const isCorrect = answers[index] === question.correct;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2 + (index * 0.1) }}
                className={`border-l-4 pl-6 ${
                  isCorrect ? 'border-green-500' : 'border-red-500'
                }`}
              >
                <div className="flex items-start space-x-3 mb-4">
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                    isCorrect 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {isCorrect ? (
                      <CheckCircleIcon className="h-5 w-5" />
                    ) : (
                      <XCircleIcon className="h-5 w-5" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className={`font-medium ${
                      isCorrect ? 'text-green-800' : 'text-red-800'
                    }`}>
                      Pregunta {index + 1}: {isCorrect ? 'Correcta' : 'Incorrecta'}
                    </p>
                  </div>
                </div>

                <Question
                  question={question}
                  questionIndex={index}
                  selectedAnswer={answers[index]}
                  onAnswerSelect={() => {}} // Disabled in review
                  showFeedback={true}
                />
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Performance insights */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="bg-primary-50 rounded-xl p-6 border border-primary-200"
      >
        <h3 className="text-lg font-semibold text-primary-800 mb-4">
          Análisis de Rendimiento
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-primary-700 mb-2">Fortalezas</h4>
            <ul className="space-y-1 text-sm text-primary-600">
              {score >= 90 && <li>• Excelente comprensión de los conceptos</li>}
              {score >= 70 && <li>• Buen manejo de la terminología</li>}
              {timeElapsed < (totalQuestions * 60) && <li>• Buena gestión del tiempo</li>}
              {correctAnswers > totalQuestions / 2 && <li>• Comprensión sólida del tema</li>}
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium text-primary-700 mb-2">Áreas de Mejora</h4>
            <ul className="space-y-1 text-sm text-primary-600">
              {score < 90 && <li>• Revisar conceptos específicos</li>}
              {score < 70 && <li>• Profundizar en el material de estudio</li>}
              {timeElapsed > (totalQuestions * 90) && <li>• Mejorar velocidad de respuesta</li>}
              {correctAnswers <= totalQuestions / 2 && <li>• Repasar todo el contenido del tema</li>}
            </ul>
          </div>
        </div>

        {/* Recommendations */}
        <div className="mt-6 p-4 bg-white rounded-lg border border-primary-200">
          <h4 className="font-medium text-primary-800 mb-2">Recomendaciones</h4>
          <p className="text-sm text-primary-700">
            {score >= 90 ? 
              "¡Excelente trabajo! Estás listo para el siguiente tema o puedes profundizar en temas avanzados relacionados." :
              score >= 70 ?
              "Buen rendimiento general. Considera revisar las preguntas incorrectas y sus explicaciones antes de continuar." :
              "Te recomendamos repasar el contenido del tema y repetir la evaluación. Los elementos interactivos pueden ayudarte a reforzar los conceptos."
            }
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default Results;