import { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "User details layout",
};

type Props = {
  children: ReactNode;
};

const UserLayout = ({ children }: Props) => {
  return <div>{children}</div>;
};

export default UserLayout;
