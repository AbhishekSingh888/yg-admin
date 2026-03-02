import axios from "axios";

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Authorization": `Bearer 6126|ZTOouwP4sNpk2nthJuc7MRsT0C9HvHlucc9xvZnd7049ef29`,
  },
});
