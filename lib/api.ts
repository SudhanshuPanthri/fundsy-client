import userSession from "@/store/store";
import axios,{AxiosError,InternalAxiosRequestConfig} from "axios";
import { toast } from "sonner"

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

export interface RefreshTokenResponse{
  email:string;
  refreshToken:string;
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

interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

//need an interceptor for handling refreshing of the tokens the moment user encounter 401

api.interceptors.request.use((config:InternalAxiosRequestConfig)=>{
  const token=userSession.getState().accessToken;
  if(token){
    config.headers.Authorization=`Bearer ${token}`;
  }
  return config;
},
(error)=>Promise.reject(error)
);

api.interceptors.response.use((response)=>response, async(error:AxiosError)=>{
  const originalRequest = error.config as CustomAxiosRequestConfig;

  //Preventing Infinite Loop
  if(error.response?.status===401 && !originalRequest._retry){
    originalRequest._retry = true;
    const {refreshToken}=userSession.getState();
    const email=userSession.getState().user?.Email;

    if(!refreshToken && !email){
      return Promise.reject(error);
    }

    //TODO instead of email get the user id as well and store it in token as well

    try{
      const response=await axios.post(`${API_BASE_URL}/Auth/refresh-tokens`,{
        email:email,
        refreshToken:refreshToken
      });

      const {accessToken,refreshToken:string}=response.data;

      //Updating the store
      userSession.getState().setTokens(accessToken,refreshToken!);

      //retry the original request with the new token
      originalRequest.headers.set('Authorization', `Bearer ${accessToken}`);
      return api(originalRequest);
    }
    catch(refreshError){
        toast.error("Your Session has expired, Please Login Again!");
        userSession.getState().logout?.();
        return Promise.reject(refreshError);
    }
  }
  return Promise.reject(error);
})


export const authAPI = {
  login: async (data: LoginData): Promise<TokenResponse> => {
    const response = await api.post("/Auth/login", data);
    return response.data;
  },

  register: async (data: RegisterData) => {
    const response = await api.post("/Auth/register", data);
    return response.data;
  },
  refreshTokens:async(data:RefreshTokenResponse):Promise<TokenResponse>=>{
    const response=await api.post("/Auth/refresh-tokens",data);
    return response.data;
  }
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

