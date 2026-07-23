import { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "UsersLayout Metadata",
};

type Props = {
  children: ReactNode;
};

export default function UsersLayout({ children }: Props) {
  return <div>{children}</div>;
}
