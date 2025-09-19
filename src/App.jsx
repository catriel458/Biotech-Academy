import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import TopicView from './pages/TopicView';
// import SubjectView from './pages/SubjectView';
// import ProgressView from './pages/ProgressView';
// import Settings from './pages/Settings';

function App() {
  return (
    <AppProvider>
      <Router>
        <Layout>
          <Routes>
            {/* Home */}
            <Route path="/" element={<Home />} />
            
            {/* Subject overview
            <Route path="/subject/:subjectId" element={<SubjectView />} />
            
            {/* Chapter overview */}
            {/* <Route path="/chapter/:subjectId/:chapterId" element={<SubjectView />} /> */}
            
            {/* Topic content */}
            {/* <Route path="/topic/:subjectId/:chapterId/:topicId" element={<TopicView />} /> */}
            
            {/* Progress tracking */}
            {/* <Route path="/progress" element={<ProgressView />} /> */}
            
            {/* Settings */}
            {/* <Route path="/settings" element={<Settings />} /> */} 
            
            {/* 404 - Not found */}
            {/* <Route path="*" element={<NotFound />} /> */}
          </Routes>
        </Layout>
      </Router>
    </AppProvider>
  );
}

// 404 Component
function NotFound() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <div className="text-6xl mb-4">🔬</div>
        <h1 className="text-4xl font-bold text-primary-800 mb-2">404</h1>
        <p className="text-xl text-primary-600 mb-6">
          Página no encontrada
        </p>
        <p className="text-primary-500 mb-8">
          La página que buscas no existe o ha sido movida.
        </p>
        <a 
          href="/"
          className="inline-flex items-center px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
        >
          Volver al Inicio
        </a>
      </div>
    </div>
  );
}

export default App;