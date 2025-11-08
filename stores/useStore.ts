import { create } from "zustand";

interface UserStore {
    userData: unknown;
    setUserData: (data: unknown) => void;
    clearUserData: () => void;
}

export const useUserStore = create<UserStore>()(
    (set) => ({
        userData: null,
        setUserData: (data) => set({ userData: data }),
        clearUserData: () => set({ userData: null }),
    })
);