import { Metadata } from "next";
import { ReactNode } from "react";

type PropsType = {
  children: ReactNode;
};

export const metadata: Metadata = {
  title: "Comment details Layout",
  description: "опис до layout коментарів",
};

const CommentLayout = ({ children }: PropsType) => {
  return <div>{children}</div>;
};

export default CommentLayout;
