import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { getNextTopic } from '../../data/subjects';
import InteractiveElement from './InteractiveElement';
import QuizContainer from '../quiz/QuizContainer';
import { 
  ClockIcon, 
  BookOpenIcon, 
  ChevronLeftIcon, 
  ChevronRightIcon,
  PlayCircleIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';

function TopicViewer({ subjectId, chapterId, topicId, content }) {
  const { state, actions } = useApp();
  const navigate = useNavigate();
  const [currentSection, setCurrentSection] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [startTime] = useState(Date.now());
  const [progress, setProgress] = useState(0);

  const topicProgressId = `${subjectId}_${chapterId}_${topicId}`;
  const topicProgress = actions.getTopicProgress(topicProgressId);

  useEffect(() => {
    // Update progress as user reads
    const timer = setInterval(() => {
      const timeSpent = Math.floor((Date.now() - startTime) / 1000);
      const readingProgress = Math.min(
        Math.floor((timeSpent / (content.estimated_duration * 60)) * 100), 
        100
      );
      setProgress(readingProgress);
    }, 1000);

    return () => clearInterval(timer);
  }, [startTime, content.estimated_duration]);

  const handleNext = () => {
    if (currentSection < content.sections.length - 1) {
      setCurrentSection(currentSection + 1);
    } else if (!showQuiz) {
      setShowQuiz(true);
    } else {
      handleComplete();
    }
  };

  const handlePrevious = () => {
    if (showQuiz) {
      setShowQuiz(false);
    } else if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
    }
  };

  const handleComplete = () => {
    const timeSpent = Math.floor((Date.now() - startTime) / 60000); // minutes
    actions.updateProgress(topicProgressId, true, null, timeSpent);
    
    // Navigate to next topic if available
    const nextTopic = getNextTopic(subjectId, chapterId, topicId);
    if (nextTopic) {
      navigate(`/topic/${nextTopic.subjectId}/${nextTopic.chapterId}/${nextTopic.topicId}`);
    } else {
      navigate('/');
    }
  };

  const handleQuizComplete = (score) => {
    const timeSpent = Math.floor((Date.now() - startTime) / 60000);
    actions.updateProgress(topicProgressId, true, score, timeSpent);
    
    // Show completion message or navigate
    setTimeout(() => {
      const nextTopic = getNextTopic(subjectId, chapterId, topicId);
      if (nextTopic) {
        navigate(`/topic/${nextTopic.subjectId}/${nextTopic.chapterId}/${nextTopic.topicId}`);
      } else {
        navigate('/');
      }
    }, 2000);
  };

  if (!content) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-primary-600">Cargando contenido...</p>
        </div>
      </div>
    );
  }

  if (showQuiz && content.quiz) {
    return (
      <div className="max-w-4xl mx-auto">
        <QuizContainer 
          questions={content.quiz}
          onComplete={handleQuizComplete}
          onBack={() => setShowQuiz(false)}
        />
      </div>
    );
  }

  const currentSectionContent = content.sections[currentSection];

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-soft border border-primary-100 p-6 mb-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center text-white"
                style={{ backgroundColor: state.currentSubject?.color }}
              >
                {state.currentSubject?.icon}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-primary-800">
                  {content.title}
                </h1>
                <p className="text-primary-600">
                  {state.currentSubject?.title} • {state.currentChapter?.title}
                </p>
              </div>
            </div>
            
            <p className="text-primary-700 leading-relaxed">
              {content.introduction}
            </p>
          </div>

          <div className="ml-6 space-y-2">
            <div className="flex items-center space-x-2 text-sm text-primary-600">
              <ClockIcon className="h-4 w-4" />
              <span>{content.estimated_duration} min</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-primary-600">
              <BookOpenIcon className="h-4 w-4" />
              <span>Sección {currentSection + 1} de {content.sections.length}</span>
            </div>
            {topicProgress.completed && (
              <div className="flex items-center space-x-2 text-sm text-green-600">
                <CheckCircleIcon className="h-4 w-4" />
                <span>Completado</span>
              </div>
            )}
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-primary-100 rounded-full h-2 overflow-hidden">
          <div 
            className="h-full bg-primary-500 transition-all duration-300"
            style={{ width: `${((currentSection + 1) / content.sections.length) * 100}%` }}
          ></div>
        </div>
        
        <div className="flex justify-between text-xs text-primary-500 mt-2">
          <span>Progreso de lectura</span>
          <span>{Math.round(((currentSection + 1) / content.sections.length) * 100)}%</span>
        </div>
      </div>

      {/* Content */}
      <div className="bg-white rounded-xl shadow-soft border border-primary-100 p-8 mb-6">
        <div className="prose prose-lg max-w-none">
          {/* Section title */}
          <h2 className="text-xl font-semibold text-primary-800 mb-6 pb-3 border-b border-primary-100">
            {currentSectionContent.subtitle}
          </h2>

          {/* Section content */}
          <div className="text-primary-700 leading-relaxed space-y-4 mb-8">
            {currentSectionContent.content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="text-justify">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Interactive elements */}
          {currentSectionContent.interactive_elements && (
            <div className="space-y-6 mb-8">
              {currentSectionContent.interactive_elements.map((element, index) => (
                <InteractiveElement 
                  key={index} 
                  element={element} 
                  subjectColor={state.currentSubject?.color}
                />
              ))}
            </div>
          )}

          {/* Key concepts */}
          {currentSectionContent.key_concepts && (
            <div className="bg-primary-50 rounded-lg p-6 border border-primary-200">
              <h3 className="font-semibold text-primary-800 mb-4 flex items-center">
                <PlayCircleIcon className="h-5 w-5 mr-2" />
                Conceptos Clave
              </h3>
              <ul className="space-y-2">
                {currentSectionContent.key_concepts.map((concept, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-primary-700">{concept}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between bg-white rounded-xl shadow-soft border border-primary-100 p-4">
        <button
          onClick={handlePrevious}
          disabled={currentSection === 0}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
            currentSection === 0
              ? 'text-primary-400 cursor-not-allowed'
              : 'text-primary-600 hover:text-primary-800 hover:bg-primary-50'
          }`}
        >
          <ChevronLeftIcon className="h-4 w-4" />
          <span>Anterior</span>
        </button>

        <div className="flex items-center space-x-2">
          {content.sections.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSection(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentSection
                  ? 'bg-primary-500'
                  : index < currentSection
                  ? 'bg-primary-300'
                  : 'bg-primary-100 hover:bg-primary-200'
              }`}
              aria-label={`Ir a sección ${index + 1}`}
            />
          ))}
          {content.quiz && (
            <div 
              className={`w-3 h-3 rounded-full transition-colors ${
                showQuiz ? 'bg-primary-500' : 'bg-primary-100'
              }`}
            />
          )}
        </div>

        <button
          onClick={handleNext}
          className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          <span>
            {currentSection < content.sections.length - 1 
              ? 'Siguiente' 
              : content.quiz && !showQuiz 
              ? 'Evaluación' 
              : 'Completar'
            }
          </span>
          <ChevronRightIcon className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export default TopicViewer;