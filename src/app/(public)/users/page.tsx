import { UsersComonent } from "@/components/users/UsersComponent";
import { Metadata } from "next";

export const generateMetadata = async (): Promise<Metadata> => {
  return { title: "Users Page" };
};

const UsersPage = () => {
  return (
    <div>
      <UsersComonent />
    </div>
  );
};

export default UsersPage;
