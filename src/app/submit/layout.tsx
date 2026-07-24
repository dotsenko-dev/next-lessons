import { Metadata } from "next";
import { ReactNode } from "react";

type PropsType = {
  children: ReactNode;
};

export const metadata: Metadata = {
  title: "Submit Layout",
  description: "Опис до сторінки Submit",
};

const SubmitLayout = ({ children }: PropsType) => {
  return <div>{children}</div>;
};

export default SubmitLayout;
