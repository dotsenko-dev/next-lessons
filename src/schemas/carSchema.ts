import * as z from "zod";

const toNumber = z.preprocess((val) => Number(val), z.number());

export const carSchema = z.object({
  id: z.number(),

  brand: z
    .string()
    .min(1, "Назва не може бути порожньою")
    .max(20, "Назва не може містити більше 20-ти символів")
    .regex(/^[a-zA-Zа-яА-яёЁіІїЇєЄҐґ]{1,20}$/, "Назва містить лише літери"),

  price: toNumber.pipe(
    z
      .number()
      .int("Ціна мусить бути цілим числом")
      .min(0, "Ціна не може бути від'ємною")
      .max(1000000, "Ціна не може перевищувати 1 млн"),
  ),

  year: toNumber.pipe(
    z
      .number()
      .int("Рік мусить бути цілим числом")
      .min(1990, "Рік не може бути меншим за 1990")
      .max(2026, "Рік не може бути вищим за 2026"),
  ),
});

export const createCarSchema = carSchema.omit({ id: true });

export type CarSchema = z.infer<typeof carSchema>;
export type CreateCarSchema = z.output<typeof createCarSchema>;
export type CreateCarInput = z.input<typeof createCarSchema>;
