import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getAllUsers, login as loginRequest } from "@/api/auth";

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      isLoading: false,
      error: null,

      login: async (username, password) => {
        set({ isLoading: true, error: null });

        try {
          const { token } = await loginRequest({ username, password });
          const users = await getAllUsers();
          const user =
            users.find(
              (entry) => entry.username.toLowerCase() === username.toLowerCase()
            ) ?? { username, email: "", name: { firstname: username, lastname: "" } };

          set({
            user,
            token,
            isLoading: false,
            error: null,
          });

          return true;
        } catch (error) {
          set({
            isLoading: false,
            error: error.message || "Invalid username or password",
          });

          return false;
        }
      },

      logout: () => {
        set({ user: null, token: null, error: null });
      },
    }),
    {
      name: "bigomah-auth",
      partialize: (state) => ({
        user: state.user,
        token: state.token,
      }),
    }
  )
);

export const useIsAuthenticated = () =>
  useAuthStore((state) => Boolean(state.token));
