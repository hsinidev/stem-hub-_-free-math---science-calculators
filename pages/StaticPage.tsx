import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { staticContent } from '../services/staticContent';
import type { StaticContent } from '../types';

const StaticPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const pageContent: StaticContent | undefined = slug ? staticContent[slug] : undefined;

  useEffect(() => {
    if (pageContent) {
      document.title = `${pageContent.title} | Financial Calculator`;
    } else {
      document.title = "Page Not Found | Financial Calculator";
    }
  }, [pageContent]);

  if (!pageContent) {
    return (
      <div className="text-center py-20">
        <h1 className="text-4xl font-bold text-white mb-4">404 - Page Not Found</h1>
        <p className="text-gray-300 mb-8">The page you are looking for does not exist.</p>
        <Link to="/" className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors">
          Go to Homepage
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto bg-gray-900 bg-opacity-50 p-8 rounded-lg shadow-lg backdrop-blur-sm border border-gray-700">
      <article className="prose prose-invert lg:prose-xl prose-h1:text-white prose-p:text-gray-300 prose-a:text-indigo-400 hover:prose-a:text-indigo-300">
        <h1>{pageContent.title}</h1>
        <div>{pageContent.content}</div>
      </article>
    </div>
  );
};

export default StaticPage;
