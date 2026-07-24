import { IUser } from "@/models/users/IUser";
import { SearchParams } from "next/dist/server/request/search-params";

type PropsType = {
  searchParams: Promise<SearchParams>;
};

export const UserDetailsComponent = async ({ searchParams }: PropsType) => {
  const { data } = await searchParams;
  let user: IUser | null = null;

  if (typeof data === "string") {
    user = JSON.parse(data);
  }

  if (!user) return <div>Не знайдено такого користувача</div>;

  return (
    <div>
      <p>ID: {user.id}</p>
      <p>Name: {user.name}</p>
      <p>Tel.: {user.phone}</p>
    </div>
  );
};
