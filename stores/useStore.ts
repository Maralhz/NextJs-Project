import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface UserState {
  createUserData: any | null;        // from OAuth callback
  setCreateUserData: (data: any) => void;

  divarUserData: any | null;  // from divar-order-update-user
  setDivarUserData: (data: any) => void;

  clearUserData: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      createUserData: null,
      divarUserData: null,

      setCreateUserData: (data) => set({ createUserData: data }),

      setDivarUserData: (response) => {
        if (!response?.data) {
          set({ divarUserData: null });
          return;
        }

        const { access_token, ...safeData } = response.data;

        set({
          divarUserData: {
            ...response,
            data: safeData, // access_token removed from persisted storage
          },
        });
      },

      clearUserData: () =>
        set({
          createUserData: null,
          divarUserData: null,
        }),
    }),
    {
      name: "user-session-storage", //keyname
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);