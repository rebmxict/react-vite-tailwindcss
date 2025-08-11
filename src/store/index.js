import { create } from 'zustand';

const useStore = create((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  clearUser: () => set({ user: null }),
  login: (email, password) =>
    set({
      user: { email }, // Simulate login; in a real app, validate with a backend
    }),
  signup: (email, password) =>
    set({
      user: { email }, // Simulate signup; in a real app, send to backend
    }),
}));

export default useStore;