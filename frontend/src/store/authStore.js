import { create } from "zustand";
import API from "../api/axios";

export const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem("token") || null,
  loading: false,

  login: async (email, password) => {
    try {
      set({ loading: true });
      const res = await API.post("/auth/login", { email, password });

      const token = res.data.token;
      localStorage.setItem("token", token);

      set({
        user: res.data.user,
        token,
        loading: false,
      });

      return { success: true };
    } catch (err) {
      set({ loading: false });
      return {
        success: false,
        message: err.response?.data?.message || "Login failed",
      };
    }
  },

  register: async (name, email, password) => {
    try {
      set({ loading: true });
      const res = await API.post("/auth/register", {
        name,
        email,
        password,
      });

      const token = res.data.token;
      localStorage.setItem("token", token);

      set({
        user: res.data.user,
        token,
        loading: false,
      });

      return { success: true };
    } catch (err) {
      set({ loading: false });
      return {
        success: false,
        message: err.response?.data?.message || "Register failed",
      };
    }
  },

  fetchUser: async () => {
    try {
      const res = await API.get("/auth/me");
      set({ user: res.data.user });
    } catch {
      set({ user: null, token: null });
      localStorage.removeItem("token");
    }
  },

  logout: () => {
    localStorage.removeItem("token");
    set({ user: null, token: null });
  },
}));