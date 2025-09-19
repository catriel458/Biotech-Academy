import React, { createContext, useContext, useReducer, useEffect } from 'react';

// Estado inicial
const initialState = {
  currentSubject: null,
  currentChapter: null,
  currentTopic: null,
  userProgress: {},
  quizResults: {},
  sidebarOpen: true,
  theme: 'light',
  userPreferences: {
    animationsEnabled: true,
    soundEnabled: false,
    language: 'es'
  }
};

// Actions
const AppActions = {
  SET_CURRENT_SUBJECT: 'SET_CURRENT_SUBJECT',
  SET_CURRENT_CHAPTER: 'SET_CURRENT_CHAPTER',
  SET_CURRENT_TOPIC: 'SET_CURRENT_TOPIC',
  UPDATE_PROGRESS: 'UPDATE_PROGRESS',
  ADD_QUIZ_RESULT: 'ADD_QUIZ_RESULT',
  TOGGLE_SIDEBAR: 'TOGGLE_SIDEBAR',
  SET_THEME: 'SET_THEME',
  UPDATE_PREFERENCES: 'UPDATE_PREFERENCES',
  LOAD_USER_DATA: 'LOAD_USER_DATA'
};

// Reducer
function appReducer(state, action) {
  switch (action.type) {
    case AppActions.SET_CURRENT_SUBJECT:
      return {
        ...state,
        currentSubject: action.payload,
        currentChapter: null,
        currentTopic: null
      };

    case AppActions.SET_CURRENT_CHAPTER:
      return {
        ...state,
        currentChapter: action.payload,
        currentTopic: null
      };

    case AppActions.SET_CURRENT_TOPIC:
      return {
        ...state,
        currentTopic: action.payload
      };

    case AppActions.UPDATE_PROGRESS:
      return {
        ...state,
        userProgress: {
          ...state.userProgress,
          [action.payload.topicId]: {
            completed: action.payload.completed,
            score: action.payload.score,
            timeSpent: action.payload.timeSpent,
            lastAccessed: new Date().toISOString()
          }
        }
      };

    case AppActions.ADD_QUIZ_RESULT:
      return {
        ...state,
        quizResults: {
          ...state.quizResults,
          [action.payload.topicId]: {
            ...action.payload.result,
            timestamp: new Date().toISOString()
          }
        }
      };

    case AppActions.TOGGLE_SIDEBAR:
      return {
        ...state,
        sidebarOpen: !state.sidebarOpen
      };

    case AppActions.SET_THEME:
      return {
        ...state,
        theme: action.payload
      };

    case AppActions.UPDATE_PREFERENCES:
      return {
        ...state,
        userPreferences: {
          ...state.userPreferences,
          ...action.payload
        }
      };

    case AppActions.LOAD_USER_DATA:
      return {
        ...state,
        userProgress: action.payload.progress || {},
        quizResults: action.payload.quizResults || {},
        userPreferences: {
          ...state.userPreferences,
          ...action.payload.preferences
        }
      };

    default:
      return state;
  }
}

// Context
const AppContext = createContext();

// Provider Component
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Cargar datos del localStorage al iniciar
  useEffect(() => {
    const savedData = localStorage.getItem('biotech-app-data');
    if (savedData) {
      try {
        const userData = JSON.parse(savedData);
        dispatch({
          type: AppActions.LOAD_USER_DATA,
          payload: userData
        });
      } catch (error) {
        console.error('Error loading user data:', error);
      }
    }
  }, []);

  // Guardar datos en localStorage cuando cambian
  useEffect(() => {
    const dataToSave = {
      progress: state.userProgress,
      quizResults: state.quizResults,
      preferences: state.userPreferences
    };
    localStorage.setItem('biotech-app-data', JSON.stringify(dataToSave));
  }, [state.userProgress, state.quizResults, state.userPreferences]);

  // Actions helpers
  const actions = {
    setCurrentSubject: (subject) => {
      dispatch({ type: AppActions.SET_CURRENT_SUBJECT, payload: subject });
    },

    setCurrentChapter: (chapter) => {
      dispatch({ type: AppActions.SET_CURRENT_CHAPTER, payload: chapter });
    },

    setCurrentTopic: (topic) => {
      dispatch({ type: AppActions.SET_CURRENT_TOPIC, payload: topic });
    },

    updateProgress: (topicId, completed, score = null, timeSpent = 0) => {
      dispatch({
        type: AppActions.UPDATE_PROGRESS,
        payload: { topicId, completed, score, timeSpent }
      });
    },

    addQuizResult: (topicId, result) => {
      dispatch({
        type: AppActions.ADD_QUIZ_RESULT,
        payload: { topicId, result }
      });
    },

    toggleSidebar: () => {
      dispatch({ type: AppActions.TOGGLE_SIDEBAR });
    },

    setTheme: (theme) => {
      dispatch({ type: AppActions.SET_THEME, payload: theme });
    },

    updatePreferences: (preferences) => {
      dispatch({ type: AppActions.UPDATE_PREFERENCES, payload: preferences });
    },

    // Helper para obtener progreso de un tema
    getTopicProgress: (topicId) => {
      return state.userProgress[topicId] || {
        completed: false,
        score: null,
        timeSpent: 0,
        lastAccessed: null
      };
    },

    // Helper para obtener resultados de quiz
    getQuizResult: (topicId) => {
      return state.quizResults[topicId] || null;
    },

    // Calcular progreso total de un capítulo
    getChapterProgress: (chapterTopics) => {
      if (!chapterTopics.length) return 0;
      
      const completed = chapterTopics.filter(topicId => 
        state.userProgress[topicId]?.completed
      ).length;
      
      return Math.round((completed / chapterTopics.length) * 100);
    },

    // Calcular progreso total de una materia
    getSubjectProgress: (subjectTopics) => {
      if (!subjectTopics.length) return 0;
      
      const completed = subjectTopics.filter(topicId => 
        state.userProgress[topicId]?.completed
      ).length;
      
      return Math.round((completed / subjectTopics.length) * 100);
    }
  };

  const value = {
    state,
    actions,
    dispatch
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

// Custom hook
export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}

export { AppActions };