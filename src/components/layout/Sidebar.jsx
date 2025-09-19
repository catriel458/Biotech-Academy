import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { subjects } from '../../data/subjects';
import { 
  ChevronDownIcon, 
  ChevronRightIcon,
  HomeIcon,
  BookOpenIcon,
  ChartBarIcon,
  Cog6ToothIcon
} from '@heroicons/react/24/outline';

function Sidebar() {
  const { state, actions } = useApp();
  const location = useLocation();
  const [expandedSubjects, setExpandedSubjects] = useState({});
  const [expandedChapters, setExpandedChapters] = useState({});

  const toggleSubject = (subjectId) => {
    setExpandedSubjects(prev => ({
      ...prev,
      [subjectId]: !prev[subjectId]
    }));
  };

  const toggleChapter = (chapterId) => {
    setExpandedChapters(prev => ({
      ...prev,
      [chapterId]: !prev[chapterId]
    }));
  };

  const isTopicActive = (subjectId, chapterId, topicId) => {
    return location.pathname === `/topic/${subjectId}/${chapterId}/${topicId}`;
  };

  const isChapterActive = (subjectId, chapterId) => {
    return location.pathname.includes(`/${subjectId}/${chapterId}`);
  };

  const getTopicProgress = (topicId) => {
    return actions.getTopicProgress(topicId);
  };

  if (!state.sidebarOpen) {
    return (
      <aside className="fixed left-0 top-16 w-16 h-screen bg-white shadow-soft border-r border-primary-100 z-40">
        <div className="p-4 space-y-4">
          <Link 
            to="/"
            className="flex items-center justify-center p-2 rounded-lg hover:bg-primary-50 transition-colors"
          >
            <HomeIcon className="h-6 w-6 text-primary-600" />
          </Link>
          
          {Object.values(subjects).map((subject) => (
            <div key={subject.id} className="flex items-center justify-center">
              <div 
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-medium"
                style={{ backgroundColor: subject.color }}
              >
                {subject.icon}
              </div>
            </div>
          ))}
        </div>
      </aside>
    );
  }

  return (
    <aside className="fixed left-0 top-16 w-80 h-screen bg-white shadow-soft border-r border-primary-100 z-40 overflow-y-auto">
      <div className="p-4">
        {/* Navigation menu */}
        <nav className="space-y-2 mb-6">
          <Link 
            to="/"
            className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
              location.pathname === '/' 
                ? 'bg-primary-100 text-primary-800' 
                : 'hover:bg-primary-50 text-primary-700'
            }`}
          >
            <HomeIcon className="h-5 w-5" />
            <span className="font-medium">Inicio</span>
          </Link>

          <Link 
            to="/progress"
            className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
              location.pathname === '/progress' 
                ? 'bg-primary-100 text-primary-800' 
                : 'hover:bg-primary-50 text-primary-700'
            }`}
          >
            <ChartBarIcon className="h-5 w-5" />
            <span className="font-medium">Mi Progreso</span>
          </Link>
        </nav>

        <hr className="border-primary-100 mb-6" />

        {/* Subjects */}
        <div className="space-y-2">
          <h3 className="text-xs font-semibold text-primary-500 uppercase tracking-wider mb-3">
            Materias
          </h3>

          {Object.values(subjects).map((subject) => {
            const isExpanded = expandedSubjects[subject.id];
            const subjectTopics = Object.values(subject.chapters).flatMap(
              chapter => chapter.topics.map(topic => `${subject.id}_${chapter.id}_${topic.id}`)
            );
            const progress = actions.getSubjectProgress(subjectTopics);

            return (
              <div key={subject.id} className="space-y-1">
                {/* Subject header */}
                <button
                  onClick={() => toggleSubject(subject.id)}
                  className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-primary-50 transition-colors group"
                >
                  <div className="flex items-center space-x-3">
                    <div 
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm"
                      style={{ backgroundColor: subject.color }}
                    >
                      {subject.icon}
                    </div>
                    <div className="text-left">
                      <p className="font-medium text-primary-800 text-sm">
                        {subject.title}
                      </p>
                      <p className="text-xs text-primary-600">
                        {progress}% completado
                      </p>
                    </div>
                  </div>
                  {isExpanded ? (
                    <ChevronDownIcon className="h-4 w-4 text-primary-500" />
                  ) : (
                    <ChevronRightIcon className="h-4 w-4 text-primary-500" />
                  )}
                </button>

                {/* Progress bar */}
                <div className="mx-3 mb-2">
                  <div className="h-1 bg-primary-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full transition-all duration-300 rounded-full"
                      style={{ 
                        width: `${progress}%`,
                        backgroundColor: subject.color 
                      }}
                    ></div>
                  </div>
                </div>

                {/* Chapters */}
                {isExpanded && (
                  <div className="ml-4 space-y-1">
                    {Object.values(subject.chapters).map((chapter) => {
                      const chapterExpanded = expandedChapters[chapter.id];
                      const chapterProgress = actions.getChapterProgress(
                        chapter.topics.map(topic => `${subject.id}_${chapter.id}_${topic.id}`)
                      );

                      return (
                        <div key={chapter.id} className="space-y-1">
                          {/* Chapter header */}
                          <button
                            onClick={() => toggleChapter(chapter.id)}
                            className={`w-full flex items-center justify-between p-2 rounded-lg transition-colors text-sm ${
                              isChapterActive(subject.id, chapter.id)
                                ? 'bg-primary-100 text-primary-800'
                                : 'hover:bg-primary-50 text-primary-700'
                            }`}
                          >
                            <div className="flex items-center space-x-2">
                              <BookOpenIcon className="h-4 w-4" />
                              <div className="text-left">
                                <p className="font-medium">{chapter.title}</p>
                                <p className="text-xs opacity-75">
                                  {chapterProgress}% completado
                                </p>
                              </div>
                            </div>
                            {chapterExpanded ? (
                              <ChevronDownIcon className="h-3 w-3" />
                            ) : (
                              <ChevronRightIcon className="h-3 w-3" />
                            )}
                          </button>

                          {/* Topics */}
                          {chapterExpanded && (
                            <div className="ml-6 space-y-1">
                              {chapter.topics.map((topic) => {
                                const topicId = `${subject.id}_${chapter.id}_${topic.id}`;
                                const topicProgress = getTopicProgress(topicId);
                                const isActive = isTopicActive(subject.id, chapter.id, topic.id);

                                return (
                                  <Link
                                    key={topic.id}
                                    to={`/topic/${subject.id}/${chapter.id}/${topic.id}`}
                                    className={`block p-2 rounded-lg transition-colors text-sm ${
                                      isActive
                                        ? 'bg-primary-200 text-primary-900 font-medium'
                                        : 'hover:bg-primary-50 text-primary-600'
                                    }`}
                                    onClick={() => {
                                      actions.setCurrentSubject(subject);
                                      actions.setCurrentChapter(chapter);
                                      actions.setCurrentTopic(topic);
                                    }}
                                  >
                                    <div className="flex items-center justify-between">
                                      <span>{topic.title}</span>
                                      <div className="flex items-center space-x-1">
                                        {topicProgress.completed && (
                                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                        )}
                                        <span className="text-xs opacity-75">
                                          {topic.duration}min
                                        </span>
                                      </div>
                                    </div>
                                  </Link>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <hr className="border-primary-100 my-6" />

        {/* Bottom menu */}
        <div className="space-y-2">
          <Link 
            to="/settings"
            className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-primary-50 text-primary-700 transition-colors"
          >
            <Cog6ToothIcon className="h-5 w-5" />
            <span className="font-medium">Configuración</span>
          </Link>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;