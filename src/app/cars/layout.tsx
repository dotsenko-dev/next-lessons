import { Metadata } from "next";
import { ReactNode } from "react";

type PropsType = {
  children: ReactNode;
};

export const metadata: Metadata = {
  title: "Cars layout",
  description: "Опис до layout цієї сторінки",
};

const CarsLayout = ({ children }: PropsType) => {
  return <div>{children}</div>;
};

export default CarsLayout;
