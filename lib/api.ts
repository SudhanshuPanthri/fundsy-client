import axios from "axios";

const API_BASE_URL = "http://localhost:5229/api";

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  userName: string;
  email: string;
  password: string;
  role_id: number;
}

export interface TokenResponse {
  accessToken: string;
  refreshToken: string;
}

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const authAPI = {
  login: async (data: LoginData): Promise<TokenResponse> => {
    const response = await api.post("/Auth/login", data);
    return response.data;
  },

  register: async (data: RegisterData) => {
    const response = await api.post("/Auth/register", data);
    return response.data;
  },
};
