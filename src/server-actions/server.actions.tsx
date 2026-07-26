"use server";

import { db } from "@/lib/d";
import { RowDataPacket } from "mysql2";
import { revalidatePath } from "next/cache";

export const saveUser = async (formData: FormData) => {
  const nameValue = formData.get("name");

  await db.query("insert into users(name) values(?)", [nameValue]);

  revalidatePath("/");
};

export const getUsers = async (): Promise<{ id: number; name: string }[]> => {
  const [rows] = await db.query<RowDataPacket[]>("select * from users");

  return rows as { id: number; name: string }[];
};
