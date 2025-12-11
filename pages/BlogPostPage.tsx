import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogPosts } from '../services/blogPosts';
import type { BlogPost } from '../types';

const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post: BlogPost | undefined = blogPosts.find(p => p.slug === slug);

  useEffect(() => {
    if (post) {
      document.title = `${post.title} | STEM Hub`;
    } else {
      document.title = "Post Not Found | STEM Hub";
    }
  }, [post]);

  if (!post) {
    return (
      <div className="text-center py-20">
        <h1 className="text-4xl font-bold text-white mb-4">404 - Post Not Found</h1>
        <p className="text-gray-300 mb-8">The blog post you are looking for does not exist.</p>
        <Link to="/blog" className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors">
          Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
       <div className="mb-8">
        <Link to="/blog" className="text-indigo-400 hover:text-indigo-300 font-medium inline-flex items-center">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          Back to all posts
        </Link>
      </div>

      <div className="bg-gray-900 bg-opacity-50 p-8 sm:p-12 rounded-2xl shadow-lg backdrop-blur-sm border border-gray-700">
        <header className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">{post.title}</h1>
        </header>
        <article className="prose prose-invert lg:prose-xl max-w-none prose-h1:text-3xl prose-h1:font-bold prose-h2:text-2xl prose-h2:font-bold prose-p:text-gray-300 prose-a:text-indigo-400 hover:prose-a:text-indigo-300 prose-strong:text-white">
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </article>
      </div>
    </div>
  );
};

export default BlogPostPage;
