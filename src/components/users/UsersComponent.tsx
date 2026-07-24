import { userService } from "@/api/services/user.service";
import { UserComponent } from "./UserComonent";

export const UsersComponent = async () => {
  const users = await userService.getAll();

  return (
    <div>
      {users.map((user) => (
        <UserComponent user={user} key={user.id} />
      ))}
    </div>
  );
};
