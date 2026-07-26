"use client";

import { useRouter } from "next/navigation";
import { ReactNode, useEffect } from "react";

type PropsType = {
  children: ReactNode;
};

export const CarsClientWrapper = ({ children }: PropsType) => {
  const router = useRouter();

  useEffect(() => {
    router.refresh();
  }, [router]);

  return <div>{children}</div>;
};
