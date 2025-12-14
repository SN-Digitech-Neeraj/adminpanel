import "./global.css";
import { ReactNode } from "react";
import LayoutWrapper from "./LayoutWrapper";


export const metadata = {
  title: "Next.js + Tailwind Sidebar Layout",
  description: "Dynamic responsive sidebar layout",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {/* Main App Loading... */}
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}
