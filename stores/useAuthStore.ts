import { cookieAction } from '@/app/actions/cookie/cookieAction';
import { create } from 'zustand';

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
            const token = await cookieAction("access_token");
            set({ accessToken: token, loading: false });
        } catch (error) {
            set({ accessToken: null, loading: false });
        }
    }
}));