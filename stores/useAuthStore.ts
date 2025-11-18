// stores/useAuthStore.ts
import { create } from 'zustand';
import { getAccessTokenAction } from '@/app/actions/access-token/getAccessToken';

interface AuthState {
    accessToken: string | null;
    loading: boolean;
    loadToken: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
    accessToken: null,
    loading: true,

    loadToken: async () => {
        try {
            const token = await getAccessTokenAction();
            console.log("token", token)
            set({ accessToken: token, loading: false });
        } catch (error) {
            set({ accessToken: null, loading: false });
        }
    }
}));