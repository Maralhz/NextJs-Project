import { cookieAction } from '@/app/actions/cookie/cookieAction';
import { create } from 'zustand';

interface DivarAuthState {
    accessToken: string | null;
    loading: boolean;
    loadToken: () => Promise<void>;
}

export const useDivarAuthStore = create<DivarAuthState>((set) => ({
    accessToken: null,
    loading: true,

    loadToken: async () => {
        try {
            const token = await cookieAction("divar_access_token");
            set({ accessToken: token, loading: false });
        } catch (error) {
            set({ accessToken: null, loading: false });
        }
    }
}));
