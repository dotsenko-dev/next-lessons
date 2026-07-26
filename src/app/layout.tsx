import { Menu } from "@/components/menu/Menu";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Next Lessons",
  description: "My lessons Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {" "}
        <Menu />
        {children}
      </body>
    </html>
  );
}
