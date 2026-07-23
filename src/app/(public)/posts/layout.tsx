import { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Posts Layout",
  description: "Якась поки що незрозуміла тут інформація",
};

export type PropsType = {
  children: ReactNode;
};

const PostsLayout = ({ children }: PropsType) => {
  return <div>{children}</div>;
};

export default PostsLayout;
