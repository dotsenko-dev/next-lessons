import { IComment } from "@/models/comment/IComment";
import { axiosInstance } from "../instance";
import { API_KEYS } from "@/constants/api-keys";

export const commentService = {
  getAll: async (): Promise<IComment[]> => {
    const { data } = await axiosInstance<IComment[]>(API_KEYS.COMMENTS);
    return data;
  },
};
