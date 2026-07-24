import { API_ENDPOINTS } from "@/constants/api-endpoints";
import { IUser } from "@/models/users/IUser";
import Link from "next/link";

type UserPropsType = {
  user: IUser;
};

export const UserComponent = ({ user }: UserPropsType) => {
  return (
    <div>
      <Link
        href={{
          pathname: `/${API_ENDPOINTS.USERS}/${user.id}`,
          query: { data: JSON.stringify(user) },
        }}
      >
        {user.id} {user.username}
      </Link>
    </div>
  );
};
