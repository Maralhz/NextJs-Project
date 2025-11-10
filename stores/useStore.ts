// useStore.ts
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface UserState {
  createUserData: any;
  setCreateUserData: (data: any) => void;

  userData: any;
  setUserData: (data: any) => void;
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
