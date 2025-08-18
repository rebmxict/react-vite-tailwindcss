import { create } from 'zustand';

// Mock initial data
const mockPosts = [
  { id: 1, title: 'Initial Post 1', body: 'This is the first mock post.', userId: 1 },
  { id: 2, title: 'Initial Post 2', body: 'This is the second mock post.', userId: 1 },
];

const useStore = create((set) => ({
  user: null,
  posts: mockPosts,
  setUser: (user) => set({ user }),
  clearUser: () => set({ user: null }),
  login: (email) => set({ user: { email } }),
  signup: (email) => set({ user: { email } }),
  addPost: (post) => set((state) => ({ posts: [...state.posts, post] })),
}));

export default useStore;