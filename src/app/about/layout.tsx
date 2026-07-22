import { Metadata } from "next";
import { FC, ReactNode } from "react";

export const metadata: Metadata = {
  title: "AboutLayout metadata",
};

type Props = {
  children: ReactNode;
};

const AboutLayout: FC<Props> = ({ children }) => {
  return (
    <div>
      about layout
      {children}
    </div>
  );
};

export default AboutLayout;
