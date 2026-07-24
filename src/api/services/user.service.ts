import { API_ENDPOINTS } from "@/constants/api-endpoints";
import { IUser } from "@/models/users/IUser";
import { axiosInstance } from "../instance";

export const userService = {
  getAll: async (): Promise<IUser[]> => {
    const { data } = await axiosInstance<IUser[]>(API_ENDPOINTS.USERS);
    return data;
  },
};
