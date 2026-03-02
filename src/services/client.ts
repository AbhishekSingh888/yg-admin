import axios from "axios";

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// ─── REQUEST INTERCEPTOR ─────────────────────────────────────────────────────
// Injects the auth token from env (will be replaced by auth context/localStorage
// once the login flow is implemented).
apiClient.interceptors.request.use(
  (config) => {
    const token = import.meta.env.VITE_API_TOKEN;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ─── RESPONSE INTERCEPTOR ────────────────────────────────────────────────────
// Centralised error handling:
//   401 → token expired / invalid → redirect to sign-in
//   5xx → server error → surface a normalised message
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status } = error.response;

      if (status === 401) {
        // Clear any stored auth data and redirect to login
        localStorage.removeItem("token");
        window.location.href = "/signin";
      }

      if (status >= 500) {
        return Promise.reject(
          new Error("A server error occurred. Please try again later.")
        );
      }
    } else if (error.request) {
      return Promise.reject(
        new Error("Network error. Please check your connection.")
      );
    }

    return Promise.reject(error);
  }
);
