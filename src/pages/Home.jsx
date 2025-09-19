import React from 'react';
import { Link } from 'react-router-dom';
import { subjects, getAllTopics } from '../data/subjects';
import { useApp } from '../context/AppContext';
import { 
  ClockIcon, 
  ChartBarIcon, 
  BookOpenIcon,
  TrophyIcon,
  FireIcon
} from '@heroicons/react/24/outline';

function Home() {
  const { actions } = useApp();
  const allTopics = getAllTopics();

  const stats = {
    totalSubjects: Object.keys(subjects).length,
    totalTopics: allTopics.length,
    completedTopics: allTopics.filter(topic => 
      actions.getTopicProgress(`${topic.subjectId}_${topic.chapterId}_${topic.id}`).completed
    ).length,
    totalMinutes: allTopics.reduce((sum, topic) => sum + topic.duration, 0)
  };

  const recentTopics = allTopics
    .filter(topic => {
      const progress = actions.getTopicProgress(`${topic.subjectId}_${topic.chapterId}_${topic.id}`);
      return progress.lastAccessed;
    })
    .sort((a, b) => {
      const progressA = actions.getTopicProgress(`${a.subjectId}_${a.chapterId}_${a.id}`);
      const progressB = actions.getTopicProgress(`${b.subjectId}_${b.chapterId}_${b.id}`);
      return new Date(progressB.lastAccessed) - new Date(progressA.lastAccessed);
    })
    .slice(0, 5);

  const recommendedTopics = allTopics
    .filter(topic => !actions.getTopicProgress(`${topic.subjectId}_${topic.chapterId}_${topic.id}`).completed)
    .slice(0, 6);

  return (
    <div className="space-y-8">
      {/* Welcome section */}
      <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              ¡Bienvenido a BioTech Study! 🧬
            </h1>
            <p className="text-primary-100 text-lg mb-4">
              Tu plataforma interactiva para dominar la biotecnología
            </p>
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <TrophyIcon className="h-5 w-5" />
                <span>{stats.completedTopics} temas completados</span>
              </div>
              <div className="flex items-center space-x-2">
                <FireIcon className="h-5 w-5" />
                <span>¡Sigue así!</span>
              </div>
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="w-32 h-32 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <span className="text-6xl">🔬</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-soft border border-primary-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-primary-100 rounded-lg">
              <BookOpenIcon className="h-6 w-6 text-primary-600" />
            </div>
            <span className="text-2xl font-bold text-primary-800">
              {stats.totalSubjects}
            </span>
          </div>
          <p className="text-primary-600 font-medium">Materias</p>
          <p className="text-sm text-primary-500">Disponibles</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-soft border border-primary-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <ChartBarIcon className="h-6 w-6 text-blue-600" />
            </div>
            <span className="text-2xl font-bold text-primary-800">
              {stats.totalTopics}
            </span>
          </div>
          <p className="text-primary-600 font-medium">Temas</p>
          <p className="text-sm text-primary-500">Total</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-soft border border-primary-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <TrophyIcon className="h-6 w-6 text-green-600" />
            </div>
            <span className="text-2xl font-bold text-primary-800">
              {Math.round((stats.completedTopics / stats.totalTopics) * 100)}%
            </span>
          </div>
          <p className="text-primary-600 font-medium">Progreso</p>
          <p className="text-sm text-primary-500">General</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-soft border border-primary-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <ClockIcon className="h-6 w-6 text-yellow-600" />
            </div>
            <span className="text-2xl font-bold text-primary-800">
              {stats.totalMinutes}
            </span>
          </div>
          <p className="text-primary-600 font-medium">Minutos</p>
          <p className="text-sm text-primary-500">De contenido</p>
        </div>
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent topics */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl p-6 shadow-soft border border-primary-100">
            <h3 className="text-lg font-semibold text-primary-800 mb-4">
              Reciente
            </h3>
            {recentTopics.length > 0 ? (
              <div className="space-y-3">
                {recentTopics.map((topic, index) => {
                  const progress = actions.getTopicProgress(`${topic.subjectId}_${topic.chapterId}_${topic.id}`);
                  const subject = subjects[topic.subjectId];
                  
                  return (
                    <Link
                      key={`${topic.subjectId}_${topic.chapterId}_${topic.id}`}
                      to={`/topic/${topic.subjectId}/${topic.chapterId}/${topic.id}`}
                      className="block p-3 rounded-lg hover:bg-primary-50 transition-colors border border-primary-100"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="font-medium text-primary-800 text-sm">
                            {topic.title}
                          </p>
                          <p className="text-xs text-primary-600 mt-1">
                            {topic.subjectTitle} • {topic.chapterTitle}
                          </p>
                          <div className="flex items-center space-x-2 mt-2">
                            <div className="h-1 w-16 bg-primary-100 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-primary-500 transition-all"
                                style={{ width: progress.completed ? '100%' : '50%' }}
                              ></div>
                            </div>
                            <span className="text-xs text-primary-500">
                              {progress.completed ? 'Completado' : 'En progreso'}
                            </span>
                          </div>
                        </div>
                        <div 
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs flex-shrink-0 ml-3"
                          style={{ backgroundColor: subject.color }}
                        >
                          {subject.icon}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <p className="text-primary-500 text-sm text-center py-8">
                Aún no has comenzado ningún tema. ¡Comienza explorando!
              </p>
            )}
          </div>
        </div>

        {/* Subject overview */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl p-6 shadow-soft border border-primary-100">
            <h3 className="text-lg font-semibold text-primary-800 mb-6">
              Materias
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Object.values(subjects).map((subject) => {
                const totalChapters = Object.keys(subject.chapters).length;
                const totalTopicsInSubject = Object.values(subject.chapters)
                  .reduce((sum, chapter) => sum + chapter.topics.length, 0);
                
                const subjectTopicIds = Object.values(subject.chapters)
                  .flatMap(chapter => 
                    chapter.topics.map(topic => `${subject.id}_${chapter.id}_${topic.id}`)
                  );
                
                const progress = actions.getSubjectProgress(subjectTopicIds);

                return (
                  <Link
                    key={subject.id}
                    to={`/subject/${subject.id}`}
                    className="block p-4 rounded-lg border border-primary-100 hover:border-primary-300 hover:shadow-md transition-all group"
                  >
                    <div className="flex items-start space-x-4">
                      <div 
                        className="w-12 h-12 rounded-lg flex items-center justify-center text-white text-lg flex-shrink-0 group-hover:scale-105 transition-transform"
                        style={{ backgroundColor: subject.color }}
                      >
                        {subject.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-primary-800 text-sm mb-1 truncate">
                          {subject.title}
                        </h4>
                        <p className="text-xs text-primary-600 mb-3 line-clamp-2">
                          {subject.description}
                        </p>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs text-primary-500">
                            <span>{totalChapters} capítulos • {totalTopicsInSubject} temas</span>
                            <span>{progress}%</span>
                          </div>
                          <div className="w-full h-1 bg-primary-100 rounded-full overflow-hidden">
                            <div 
                              className="h-full transition-all duration-300 rounded-full"
                              style={{ 
                                width: `${progress}%`,
                                backgroundColor: subject.color 
                              }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Recommended topics */}
      {recommendedTopics.length > 0 && (
        <div className="bg-white rounded-xl p-6 shadow-soft border border-primary-100">
          <h3 className="text-lg font-semibold text-primary-800 mb-6">
            Recomendado para ti
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recommendedTopics.map((topic) => {
              const subject = subjects[topic.subjectId];
              
              return (
                <Link
                  key={`${topic.subjectId}_${topic.chapterId}_${topic.id}`}
                  to={`/topic/${topic.subjectId}/${topic.chapterId}/${topic.id}`}
                  className="block p-4 rounded-lg border border-primary-100 hover:border-primary-300 hover:shadow-md transition-all group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div 
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm flex-shrink-0"
                      style={{ backgroundColor: subject.color }}
                    >
                      {subject.icon}
                    </div>
                    <div className="flex items-center space-x-1 text-xs text-primary-500">
                      <ClockIcon className="h-3 w-3" />
                      <span>{topic.duration}min</span>
                    </div>
                  </div>
                  
                  <h4 className="font-semibold text-primary-800 text-sm mb-2">
                    {topic.title}
                  </h4>
                  
                  <p className="text-xs text-primary-600 mb-2">
                    {topic.subjectTitle} • {topic.chapterTitle}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      topic.difficulty === 'basico' ? 'bg-green-100 text-green-800' :
                      topic.difficulty === 'intermedio' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {topic.difficulty}
                    </span>
                    
                    <span className="text-xs text-primary-500 group-hover:text-primary-700 transition-colors">
                      Comenzar →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Quick actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
          <h4 className="font-semibold text-blue-900 mb-2">¿Nuevo en biotecnología?</h4>
          <p className="text-blue-700 text-sm mb-4">
            Comienza con los fundamentos de biología celular y molecular.
          </p>
          <Link 
            to="/topic/biologia_molecular_celular/microscopia/tipos_microscopio"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            Empezar aquí
          </Link>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200">
          <h4 className="font-semibold text-purple-900 mb-2">¿Listo para el desafío?</h4>
          <p className="text-purple-700 text-sm mb-4">
            Prueba temas avanzados como CRISPR o ingeniería genética.
          </p>
          <Link 
            to="/topic/biotecnologia/ingenieria_genetica/crispr_cas9"
            className="inline-flex items-center px-4 py-2 bg-purple-600 text-white text-sm font-medium rounded-lg hover:bg-purple-700 transition-colors"
          >
            Ver avanzados
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;