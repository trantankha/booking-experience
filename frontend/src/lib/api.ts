import axios from "axios";

// API Base URL from environment or default to localhost
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

export const api = axios.create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// Response Interceptor: Handle 401 (Optional: Event bus or callback to store)
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // We cannot import store here due to cycle. 
            // Rely on the store checking 401 or window event?
            // Or just let the UI handle it. 
            // For now, simple console error. 
            // In a real app, I'd use an event emitter.
            if (typeof window !== 'undefined') {
                window.dispatchEvent(new Event('auth:unauthorized'));
            }
        }
        return Promise.reject(error);
    }
);
