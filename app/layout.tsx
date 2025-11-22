import "./globals.css";
import { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Providers from "./providers";

export const metadata = {
  title: "Lotus News Portal",
  description: "Latest News Platform",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-100">
        <Providers>
          <Navbar />
          <main className="min-h-screen">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
