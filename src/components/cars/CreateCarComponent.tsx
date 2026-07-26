"use client";

import { createCarAction } from "@/actions/car.actions";
import {
  CreateCarInput,
  CreateCarSchema,
  createCarSchema,
} from "@/schemas/carSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { useForm } from "react-hook-form";

export const CreateCarComponent = () => {
  const [createdCar, formAction] = useActionState(createCarAction, undefined);
  const router = useRouter();

  useEffect(() => {
    if (createdCar) {
      router.refresh();
    }
  }, [createdCar, router]);

  const {
    register,
    formState: { errors, isValid },
  } = useForm<CreateCarInput, undefined, CreateCarSchema>({
    resolver: zodResolver(createCarSchema),
    mode: "onChange",
  });

  return (
    <div>
      <form action={formAction}>
        <label>
          <input type="text" {...register("brand")} placeholder="brand" />
          {errors.brand?.message}
        </label>

        <label>
          <input
            type="number"
            {...register("price", { valueAsNumber: true })}
            placeholder="price"
          />
          {errors.price?.message}
        </label>

        <label>
          <input
            type="number"
            {...register("year", { valueAsNumber: true })}
            placeholder="year"
          />
          {errors.year?.message}
        </label>

        <button disabled={!isValid}>create</button>
      </form>
      {createdCar && (
        <div>
          <p>ID: {createdCar.id}</p>
          <p>Brand: {createdCar.brand}</p>
          <p>Price: {createdCar.price}</p>
          <p>Year: {createdCar.year}</p>
        </div>
      )}
    </div>
  );
};
