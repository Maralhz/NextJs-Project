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
      setUserData: (userData) => {
        if (!userData) return;

        const { data } = userData;
        const { access_token, ...restData } = data || {};

        // Save everything except the access_token to Zustand/sessionStorage
        set({
          userData: {
            ...userData,
            data: restData,
          },
        });
      },
    }),
    {
      name: "user-session-storage", // key name
      storage: createJSONStorage(() => sessionStorage), // <-- use sessionStorage
    }
  )
);
