import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface UserState {
  createUserData: any | null;        // from OAuth callback
  setCreateUserData: (data: any) => void;

  divarUserData: any | null;         // from divar-order-update-user
  setDivarUserData: (data: any) => void;

  clearUserData: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      createUserData: null,
      divarUserData: null,

      // -----------------------
      // CREATE USER DATA (OAuth)
      // -----------------------
      setCreateUserData: (res) => {
        if (!res?.data) {
          set({ createUserData: null });
          return;
        }

        // Remove access_token before persisting
        const { access_token, ...safeData } = res.data;

        set({
          createUserData: {
            ...res,
            data: safeData, 
          },
        });
      },

      // -----------------------
      // DIVAR USER DATA
      // -----------------------
      setDivarUserData: (response) => {
        if (!response?.data) {
          set({ divarUserData: null });
          return;
        }

        const { access_token, ...safeData } = response.data;

        set({
          divarUserData: {
            ...response,
            data: safeData, 
          },
        });
      },

      // -----------------------
      // CLEAR ALL USER DATA
      // -----------------------
      clearUserData: () =>
        set({
          createUserData: null,
          divarUserData: null,
        }),
    }),
    {
      name: "user-session-storage", // keyname
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
