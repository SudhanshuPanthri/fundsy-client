import { create } from 'zustand';
import { createJSONStorage, persist, PersistOptions } from "zustand/middleware";

type User = {
    Email: string | null,
}

type SessionState = {
    user: User | null,
    accessToken: string | null,
    refreshToken: string | null,
    hydrated: boolean,
    setUser: (user: User) => void;
    setTokens: (accessToken: string, refreshToken: string) => void;
    logout: () => void;
    setHydrated: (hydrated: boolean) => void;
};

const userSession = create(
    persist<SessionState>(
        (set) => ({
            user: null,
            accessToken: null,
            refreshToken: null,
            hydrated: false,
            setUser: (user) => set({ user }),
            setTokens: (accessToken, refreshToken) => set({ accessToken, refreshToken }),
            logout: () => set({ user: null, accessToken: null, refreshToken: null }),
            setHydrated: (hydrated) => set({ hydrated })
        }),
        {
            name: 'user-session',
            storage: createJSONStorage(() => localStorage),
            onRehydrateStorage: () => (state) => {
                if (state) {
                    state.setHydrated(true);
                }
            }
        }
    )
);

export default userSession;