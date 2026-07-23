import { IUser } from "@/models/user/IUser";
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

  if (!user) return <div>Користувача не знайдено</div>;

  return (
    <div>
      <p>ID: {user.id}</p>
      <p>Name: {user.name}</p>
      <p>Username: {user.username}</p>
    </div>
  );
};
