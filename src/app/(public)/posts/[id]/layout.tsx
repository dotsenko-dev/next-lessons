import { Metadata } from "next";
import { ReactNode } from "react";

type PropsType = {
  children: ReactNode;
};

export const metadata: Metadata = {
  title: "Post details Layout",
  description: "Якийсь опис",
};

const PostLayout = ({ children }: PropsType) => {
  return <div>{children}</div>;
};

export default PostLayout;
