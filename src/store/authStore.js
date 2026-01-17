import { create } from "zustand";
import { api } from "../services/api";
import { endpoints } from "../services/endpoints";
import { TOKEN_KEY } from "../utils/constants";

export const useAuthStore = create((set, get) => ({
  user: null,
  token: localStorage.getItem(TOKEN_KEY) || null,
  isLoading: false,

  isAuthed: () => Boolean(get().token),

  login: async ({ phone, password }) => {
    set({ isLoading: true });
    try {
      const { data } = await api.post(endpoints.auth.login, { phone, password });
      localStorage.setItem(TOKEN_KEY, data?.token);
      set({ token: data?.token });
      await get().fetchMe();
      return data;
    } finally {
      set({ isLoading: false });
    }
  },

  register: async (payload) => {
    set({ isLoading: true });
    try {
      const { data } = await api.post(endpoints.auth.register, payload);
      localStorage.setItem(TOKEN_KEY, data?.token);
      set({ token: data?.token });
      await get().fetchMe();
      return data;
    } finally {
      set({ isLoading: false });
    }
  },

  fetchMe: async () => {
    const token = get().token;
    if (!token) return;
    const { data } = await api.get(endpoints.auth.me);
    set({ user: data?.user || data }); // backend may return {user} or user directly
  },

  logout: () => {
    localStorage.removeItem(TOKEN_KEY);
    set({ token: null, user: null });
  },
}));
