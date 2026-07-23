import { IPost } from "@/models/post/IPost";
import { axiosInstance } from "../instance";
import { API_KEYS } from "@/constants/api-keys";

export const postService = {
  getAll: async (): Promise<IPost[]> => {
    const { data } = await axiosInstance<IPost[]>(API_KEYS.POSTS);
    return data;
  },
};
