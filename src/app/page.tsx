"use client";

import { UserFormData, userSchema } from "@/lib/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

export default function Home() {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<UserFormData>({
    resolver: zodResolver(userSchema),
    mode: "onChange",
  });

  const onSubmit = async (data: UserFormData) => {
    const res = await fetch("/api/users", {
      method: "POST",
      body: JSON.stringify(data),
    });

    const json = await res.json();
    console.log(json);
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <input {...register("name")} placeholder="Name" />
          {errors.name?.message}
        </div>

        <div>
          <input {...register("email")} placeholder="EMail" />
          {errors.email?.message}
        </div>

        <div>
          <input {...register("password")} placeholder="Password" />
          {errors.password?.message}
        </div>

        <button type="submit" disabled={!isValid}>
          send
        </button>
      </form>
      <h1>Home Page</h1>
    </div>
  );
}
