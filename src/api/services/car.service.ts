import { API_ENDPOINT } from "@/constants/api-endpoints";
import { CarSchema, carSchema, CreateCarSchema } from "@/schemas/carSchema";
import z from "zod";
import { axiosInstance } from "../instance";

export const carService = {
  getAll: async (): Promise<CarSchema[] | undefined> => {
    const { data } = await axiosInstance(API_ENDPOINT.CARS);

    const result = z.array(carSchema).safeParse(data);

    if (!result.success) {
      console.log("Помилка валідації API: ", result.error.flatten());
      return;
    }

    return result.data;
  },

  create: async (formData: CreateCarSchema): Promise<CarSchema | undefined> => {
    const { data } = await axiosInstance.post(API_ENDPOINT.CARS, formData);

    const result = carSchema.safeParse(data);

    if (!result.success) {
      console.log(
        "Не вдалося завантажити створений авто: ",
        result.error.flatten(),
      );
      return;
    }

    return result.data;
  },
};
