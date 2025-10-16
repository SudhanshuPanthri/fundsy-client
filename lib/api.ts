import userSession from "@/store/store";
import axios from "axios";

const API_BASE_URL = "https://localhost:7284/api";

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

export interface Project {
  title: string;
  description: string;
  goal: number;
  catergory_id: number;
  projectImage: string;
  userEmail: string;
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

export const lookupAPI = {
  getCategories: async () => {
    const response = await api.get("/Lookup/categories");
    return response.data;
  },
  getRoles: async () => {
    const response = await api.get("/Lookup/roles");
    return response.data;
  }
}

//when creating a project we need the user id or anytihing that can link it to the user (foreign key)
//what i'll do
//get the token from local storage extract the user information from it and send it with the API
export const projectAPI = {
  createProject: async (data: Project): Promise<Project> => {
    const token = userSession.getState().accessToken;

    if (token === null) {
      throw new Error("User is not authenticated");
    }
    const response = await api.post("/Project/create", data, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return response.data;
  },
  getAllProjects: async () => {
    const token = userSession.getState().accessToken;

    if (token === null) {
      throw new Error("User is not authenticated");
    }
    const response = await api.get("/Project/all", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return response.data;
  }
}

