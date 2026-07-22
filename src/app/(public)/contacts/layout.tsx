import { Metadata } from "next";
import { FC, ReactNode } from "react";

export const metadata: Metadata = {
  title: "ContactsLayout metadata",
};

type Props = {
  children: ReactNode;
};

const ContactsLayout: FC<Props> = ({ children }) => {
  return <div>{children}</div>;
};

export default ContactsLayout;
