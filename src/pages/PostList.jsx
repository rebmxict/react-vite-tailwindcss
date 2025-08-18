import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import useStore from '../store';
import { Link } from 'react-router-dom';

const fetchPosts = async () => {
  const { data } = await axios.get('https://jsonplaceholder.typicode.com/posts');
  return data;
};

function PostList() {
  const { data: apiPosts, error, isLoading } = useQuery({ queryKey: ['posts'], queryFn: fetchPosts });
  const { posts } = useStore();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <p className="text-xl font-semibold text-blue-600 animate-pulse">Loading posts...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <p className="text-xl font-semibold text-red-600">Error loading posts: {error.message}</p>
      </div>
    );
  }

  const displayPosts = posts.length > 0 ? posts : apiPosts;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-gray-800 text-center mb-6">Latest Posts</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayPosts.map((post) => (
          <Link to={`/posts/${post.id}`} key={post.id} className="block">
            <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
              <h2 className="text-xl font-semibold text-blue-700 mb-2">{post.title || 'No Title'}</h2>
              <p className="text-gray-600 line-clamp-3">{post.body || 'No Content'}</p>
              <p className="mt-4 text-sm text-gray-500">Post ID: {post.id}</p>
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-4 text-center">
        <Link to="/create-post" className="text-blue-600 hover:underline">Go to Create Post</Link>
      </div>
    </div>
  );
}

export default PostList;