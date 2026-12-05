import customFetch from '@/lib/customFetch';
import { create } from 'zustand';
import toast from 'react-hot-toast';
import { useChatStore } from './useChatStore';
import { io } from 'socket.io-client';

const BASE_URL =
  import.meta.env.MODE === 'development' ? 'http://localhost:4200' : '/';

export const useAuthStore = create((set, get) => ({
  user: null,
  isSigningUp: false,
  isLoggingIn: false,
  isCheckingAuth: true,
  isUpdating: false,
  socket: null,
  onlineUsers: [],
  checkAuth: async () => {
    try {
      const res = await customFetch.get('/user/get-user');
      set({ user: res.data.user });
      const { socket } = get();
      if (!socket) {
        get().socketConnection();
      }
    } catch (error) {
      console.log('Error in checking Auth', error);
      set({ user: null });
    } finally {
      set({ isCheckingAuth: false });
    }
  },

  logout: async () => {
    try {
      await customFetch.post('/auth/logout');
      set({
        user: null,
      });
      useChatStore.getState().resetChat();
      toast.success('User logged out successfully');
      get().socketDisconnect();
    } catch (error) {
      toast.error('Error in Logging out');
      console.log('Logged out error: ', error);
    }
  },

  signup: async (data) => {
    set({ isSigningUp: true });
    try {
      const res = await customFetch.post('/auth/register', data);
      set({ user: res.data });
      toast.success('Account created successfully');
      get().socketConnection();
    } catch (error) {
      toast.error(error.response.data.msg);
    } finally {
      set({ isSigningUp: false });
    }
  },

  login: async (data) => {
    set({ isLoggingIn: true });
    useChatStore.getState().resetChat();
    try {
      const res = await customFetch.post('/auth/login', data);
      set({ user: res.data.user });
      toast.success('logged in successfully');
      get().socketConnection();
    } catch (error) {
      toast.error(error.response.data.msg);
    } finally {
      set({ isLoggingIn: false });
    }
  },

  updateProfile: async (data) => {
    set({ isUpdating: true });
    try {
      const res = await customFetch.post('/user/update-user', data);
      set({ user: res.data.user });
      toast.success('update successfully');
    } catch (error) {
      toast.error(error.response.data.msg);
    } finally {
      set({ isUpdating: false });
    }
  },

  socketConnection: async () => {
    const { user, socket } = get();
    if (!user || socket?.connected) return;
    const newSocket = io(BASE_URL, {
      withCredentials: true,
    });
    set({ socket: newSocket });

    newSocket.on('getOnlineUsers', (usersId) => {
      set({ onlineUsers: usersId });
    });
  },

  socketDisconnect: () => {
    const { socket } = get();
    if (socket?.connected) socket.disconnect();
  },
}));
