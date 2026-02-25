import { create } from "zustand";
import { persist } from "zustand/middleware";
import { User, AuthResponse, LoginCredentials, RegisterCredentials } from "@/features/auth/types/auth.types";
import { api } from "@/lib/api";

interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    login: (credentials: LoginCredentials) => Promise<void>;
    register: (credentials: RegisterCredentials) => Promise<void>;
    logout: () => void;
    getMe: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set, get) => ({
            user: null,
            token: null,
            isAuthenticated: false,

            login: async (credentials) => {
                const { data } = await api.post<AuthResponse>("/auth/login", credentials);
                const token = data.access_token;
                set({ token, isAuthenticated: true });
                // Set header directly
                api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
                await get().getMe();
            },

            register: async (credentials) => {
                // Backend returns User, not token immediately? 
                // Plan said /auth/register returns User.
                await api.post<User>("/auth/register", credentials);
            },

            logout: () => {
                set({ user: null, token: null, isAuthenticated: false });
                delete api.defaults.headers.common["Authorization"];
                // Call backend logout
                api.post("/auth/logout").catch(() => { });
            },

            getMe: async () => {
                try {
                    // Ensure header is set if reloading page (persist rehydration handled below or via interceptor wrapper)
                    const token = get().token;
                    if (token && !api.defaults.headers.common["Authorization"]) {
                        api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
                    }

                    const { data } = await api.get<User>("/auth/me");
                    set({ user: data });
                } catch (error) {
                    get().logout();
                }
            },
        }),
        {
            name: "auth-storage",
            onRehydrateStorage: () => (state) => {
                if (state && state.token) {
                    api.defaults.headers.common["Authorization"] = `Bearer ${state.token}`;
                }
            }
        }
    )
);

// Listen for 401 events from api.ts
if (typeof window !== 'undefined') {
    window.addEventListener('auth:unauthorized', () => {
        useAuthStore.getState().logout();
    });
}
