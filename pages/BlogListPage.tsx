import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../services/blogPosts';
import type { BlogPost } from '../types';

function createExcerpt(htmlContent: string, length = 150) {
  const text = htmlContent.replace(/<[^>]+>/g, ''); // Strip HTML tags
  if (text.length <= length) {
    return text;
  }
  return text.slice(0, length) + '...';
}

const BlogListPage: React.FC = () => {
  useEffect(() => {
    document.title = "Blog | STEM Hub";
  }, []);

  return (
    <div className="py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Our Blog</h1>
        <p className="text-lg text-gray-300">Insights into finance, math, and science from the STEM Hub team.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post: BlogPost) => (
          <div key={post.slug} className="bg-gray-900 bg-opacity-50 rounded-2xl shadow-lg backdrop-blur-sm border border-gray-700 hover:border-indigo-500 transition-all flex flex-col overflow-hidden">
            <div className="p-6 flex flex-col flex-grow">
              <h2 className="text-2xl font-bold text-white mb-3">
                <Link to={`/blog/${post.slug}`} className="hover:text-indigo-400 transition-colors">
                  {post.title}
                </Link>
              </h2>
              <p className="text-gray-400 flex-grow mb-6 line-clamp-4">
                {createExcerpt(post.content)}
              </p>
              <Link to={`/blog/${post.slug}`} className="text-indigo-400 hover:text-indigo-300 font-semibold mt-auto self-start">
                Read More &rarr;
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogListPage;
