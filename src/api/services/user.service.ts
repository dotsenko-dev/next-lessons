import { IUser } from "@/models/user/IUser";
import { axiosInstance } from "../instance";
import { API_KEYS } from "@/constants/api-keys";

export const userService = {
  getAll: async (): Promise<IUser[]> => {
    const { data } = await axiosInstance<IUser[]>(API_KEYS.USERS);
    return data;
  },
};
