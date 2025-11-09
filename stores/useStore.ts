// useStore.ts
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface UserState {
  createUserData: unknown;
  setCreateUserData: (data: unknown) => void;

  userData: unknown;
  setUserData: (data: unknown) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      createUserData: null,
      setCreateUserData: (data) => set({ createUserData: data }),

      userData: null,
      setUserData: (data) => set({ userData: data }),
    }),
    {
      name: "user-session-storage", // key name
      storage: createJSONStorage(() => sessionStorage), // <-- use sessionStorage
    }
  )
);
