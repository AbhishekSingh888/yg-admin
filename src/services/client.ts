import axios from "axios";

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Authorization": `Bearer 6078|ANLzFNNwZvnuqXlW9Qg0mM1kDQvxjOgTwwiDzo1zbec69b38`,
  },
});
