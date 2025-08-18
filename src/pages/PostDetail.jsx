import React from 'react';
import { useParams, Link } from 'react-router-dom';
import useStore from '../store';
import CommentList from '../components/CommentList';

function PostDetail() {
  const { id } = useParams();
  const { posts } = useStore();

  const post = posts.find((p) => p.id === parseInt(id));

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-100 p-6">
        <p className="text-xl text-gray-600">Post not found</p>
        <Link to="/posts" className="text-blue-600 hover:underline mt-4 inline-block">Back to Posts</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">{post.title || 'No Title'}</h1>
      <p className="text-gray-600 mb-6">{post.body || 'No Content'}</p>
      <div className="mb-6">
        <p className="text-sm text-gray-500">Post ID: {post.id}</p>
      </div>
      <h2 className="text-2xl font-semibold text-gray-700 mb-4">Comments</h2>
      <CommentList postId={post.id} />
      <div className="mt-4">
        <Link to="/posts" className="text-blue-600 hover:underline">Back to Posts</Link>
      </div>
    </div>
  );
}

export default PostDetail;