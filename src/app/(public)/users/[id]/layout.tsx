import { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "UserLayout metadata",
};

type Props = {
  children: ReactNode;
};

export default function UserLayout({ children }: Props) {
  return <div>{children}</div>;
}
