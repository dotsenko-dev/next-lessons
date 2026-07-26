import { Metadata } from "next";
import { ReactNode } from "react";

type PropsType = {
  children: ReactNode;
};

export const metadata: Metadata = {
  title: "Create car Layout",
  description: "Опис до create car layout",
};

const CreateCarLayout = ({ children }: PropsType) => {
  return <div>{children}</div>;
};

export default CreateCarLayout;
