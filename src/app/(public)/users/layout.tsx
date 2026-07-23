import { Metadata } from "next";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export const metadata: Metadata = {
  title: "Users Layout",
};

const UsersLayout = ({ children }: Props) => {
  return <div>{children}</div>;
};

export default UsersLayout;
