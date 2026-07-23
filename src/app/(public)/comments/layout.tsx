import { Metadata } from "next";
import { ReactNode } from "react";

type PropsType = {
  children: ReactNode;
};

export const metadata: Metadata = {
  title: "Comment Layout",
  description: "Опис до layout коментарів",
};

const CommentsLayout = ({ children }: PropsType) => {
  return <div>{children}</div>;
};

export default CommentsLayout;
