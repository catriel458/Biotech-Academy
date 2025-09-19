import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { getTopicPath } from '../data/subjects';
import TopicViewer from '../components/content/TopicViewer';
import { sampleContent } from '../data/sampleContent';

function TopicView() {
  const { subjectId, chapterId, topicId } = useParams();
  const navigate = useNavigate();
  const { actions } = useApp();
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadTopic = async () => {
      try {
        setLoading(true);
        
        // Get topic path info
        const topicPath = getTopicPath(subjectId, chapterId, topicId);
        
        if (!topicPath) {
          setError('Tema no encontrado');
          return;
        }

        // Set current navigation context
        actions.setCurrentSubject(topicPath.subject);
        actions.setCurrentChapter(topicPath.chapter);
        actions.setCurrentTopic(topicPath.topic);

        // Load content (this would normally come from an API or database)
        const topicContentId = `${subjectId}_${chapterId}_${topicId}`;
        const topicContent = sampleContent[topicContentId];
        
        if (!topicContent) {
          // Generate basic content structure if not found
          setContent({
            title: topicPath.topic.title,
            introduction: `Introducción al tema de ${topicPath.topic.title}. Este contenido está en desarrollo.`,
            estimated_duration: topicPath.topic.duration || 15,
            sections: [
              {
                subtitle: "Conceptos Fundamentales",
                content: `Este es el contenido del tema ${topicPath.topic.title}. Aquí aprenderás los conceptos fundamentales necesarios para comprender este importante tema de ${topicPath.subject.title}.`,
                key_concepts: [
                  "Concepto clave 1",
                  "Concepto clave 2",
                  "Concepto clave 3"
                ],
                interactive_elements: [
                  {
                    type: "animation",
                    description: "Animación interactiva para visualizar los conceptos"
                  }
                ]
              },
              {
                subtitle: "Aplicaciones Prácticas",
                content: "Las aplicaciones prácticas de estos conceptos son fundamentales para entender su importancia en el contexto de la biotecnología moderna.",
                interactive_elements: [
                  {
                    type: "interactive_diagram",
                    description: "Diagrama interactivo mostrando las aplicaciones"
                  }
                ]
              }
            ],
            quiz: [
              {
                question: "¿Cuál es el concepto más importante de este tema?",
                type: "multiple_choice",
                options: [
                  "Concepto A",
                  "Concepto B",
                  "Concepto C",
                  "Concepto D"
                ],
                correct: 0,
                explanation: "El concepto A es fundamental porque establece las bases para entender los demás conceptos del tema."
              },
              {
                question: "¿Verdadero o falso? Este tema es importante para la biotecnología.",
                type: "true_false",
                options: [
                  "Verdadero",
                  "Falso"
                ],
                correct: 0,
                explanation: "Verdadero. Este tema es fundamental para entender los principios básicos de la biotecnología."
              }
            ]
          });
        } else {
          setContent(topicContent);
        }
        
      } catch (err) {
        setError('Error cargando el contenido del tema');
        console.error('Error loading topic:', err);
      } finally {
        setLoading(false);
      }
    };

    loadTopic();
  }, [subjectId, chapterId, topicId, actions]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-primary-800 mb-2">
            Cargando contenido...
          </h2>
          <p className="text-primary-600">
            Preparando el tema para ti
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center max-w-md">
          <div className="text-red-500 mb-4">
            <svg className="h-16 w-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            {error}
          </h2>
          <p className="text-gray-600 mb-6">
            No pudimos cargar el contenido de este tema. Por favor, intenta nuevamente.
          </p>
          <div className="space-x-4">
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              Reintentar
            </button>
            <button
              onClick={() => navigate('/')}
              className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
            >
              Volver al Inicio
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <TopicViewer 
      subjectId={subjectId}
      chapterId={chapterId}
      topicId={topicId}
      content={content}
    />
  );
}

export default TopicView;