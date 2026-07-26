"use server";

import { carService } from "@/api/services/car.service";
import { CarSchema, createCarSchema } from "@/schemas/carSchema";
import { revalidatePath } from "next/cache";

export const createCarAction = async (
  prevState: CarSchema | undefined,
  formData: FormData,
): Promise<CarSchema | undefined> => {
  const rawData = Object.fromEntries(formData);

  const parsedData = createCarSchema.parse(rawData);

  const newCar = await carService.create(parsedData);

  if (newCar) revalidatePath("/cars");

  return newCar;
};
