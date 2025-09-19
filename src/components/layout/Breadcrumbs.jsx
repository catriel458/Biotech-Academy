import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ChevronRightIcon, HomeIcon } from '@heroicons/react/24/outline';

function Breadcrumbs() {
  const { state } = useApp();
  
  const breadcrumbs = [];
  
  // Home
  breadcrumbs.push({
    title: 'Inicio',
    icon: <HomeIcon className="h-4 w-4" />,
    href: '/',
    isHome: true
  });

  // Subject
  if (state.currentSubject) {
    breadcrumbs.push({
      title: state.currentSubject.title,
      href: `/subject/${state.currentSubject.id}`,
      color: state.currentSubject.color
    });
  }

  // Chapter
  if (state.currentChapter) {
    breadcrumbs.push({
      title: state.currentChapter.title,
      href: `/chapter/${state.currentSubject.id}/${state.currentChapter.id}`
    });
  }

  // Topic
  if (state.currentTopic) {
    breadcrumbs.push({
      title: state.currentTopic.title,
      href: `/topic/${state.currentSubject.id}/${state.currentChapter.id}/${state.currentTopic.id}`,
      isCurrent: true
    });
  }

  if (breadcrumbs.length <= 1) return null;

  return (
    <nav className="flex items-center space-x-2 text-sm">
      {breadcrumbs.map((crumb, index) => (
        <React.Fragment key={index}>
          {index > 0 && (
            <ChevronRightIcon className="h-4 w-4 text-primary-400 flex-shrink-0" />
          )}
          
          {crumb.isCurrent ? (
            <span className="flex items-center space-x-1 text-primary-800 font-medium">
              {crumb.icon && crumb.icon}
              <span>{crumb.title}</span>
            </span>
          ) : (
            <Link
              to={crumb.href}
              className="flex items-center space-x-1 text-primary-600 hover:text-primary-800 transition-colors"
            >
              {crumb.icon && crumb.icon}
              <span>{crumb.title}</span>
            </Link>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}

export default Breadcrumbs;