import { IUser } from "@/models/user/IUser";
import Link from "next/link";

type UserPropType = {
  user: IUser;
};

export const UserComponent = ({ user }: UserPropType) => {
  return (
    <div>
      <Link
        href={{
          pathname: `/users/${user.id}`,
          query: { data: JSON.stringify(user) },
        }}
      >
        {user.id} {user.name}
      </Link>
    </div>
  );
};
