import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useQueryClient, useMutation } from '@tanstack/react-query';
import axios from 'axios';
import toast from 'react-hot-toast';
import useStore from '../store';
import { Link, useNavigate } from 'react-router-dom';

const postSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  content: z.string().min(10, 'Content must be at least 10 characters'),
});

function PostCreate() {
  const queryClient = useQueryClient();
  const { posts, addPost } = useStore();
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: (newPost) => axios.post('https://jsonplaceholder.typicode.com/posts', newPost),
    onSuccess: (response) => {
      const newPost = {
        id: response.data.id, // Use the id from the API response
        title: response.data.title,
        body: response.data.body,
        userId: response.data.userId,
      };
      addPost(newPost);
      queryClient.invalidateQueries(['posts']);
      toast.success('Post created successfully!');
      navigate('/posts');
    },
    onError: (error) => toast.error(`Error creating post: ${error.message}`),
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(postSchema),
    mode: 'onChange',
  });

  const onSubmit = (data) => mutation.mutate({ title: data.title, body: data.content, userId: 1 });

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-gray-800 text-center mb-6">Create New Post</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-lg">
        <div className="mb-4">
          <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
          <input
            id="title"
            {...register('title')}
            className={`w-full p-2 border-2 rounded-md ${errors.title ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500`}
            placeholder="Enter post title"
          />
          {errors.title && <p className="text-sm text-red-600 mt-1">{errors.title.message}</p>}
        </div>
        <div className="mb-4">
          <label htmlFor="content" className="block text-sm font-medium text-gray-700">Content</label>
          <textarea
            id="content"
            {...register('content')}
            className={`w-full p-2 border-2 rounded-md ${errors.content ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500`}
            placeholder="Enter post content"
            rows="4"
          />
          {errors.content && <p className="text-sm text-red-600 mt-1">{errors.content.message}</p>}
        </div>
        <button
          type="submit"
          disabled={!isValid || mutation.isLoading}
          className={`w-full py-2 px-4 rounded-md text-white font-semibold ${isValid && !mutation.isLoading ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-400 cursor-not-allowed'}`}
        >
          {mutation.isLoading ? 'Creating...' : 'Create Post'}
        </button>
      </form>
      <div className="mt-4 text-center">
        <Link to="/posts" className="text-blue-600 hover:underline">Go to Post List</Link>
      </div>
    </div>
  );
}

export default PostCreate;