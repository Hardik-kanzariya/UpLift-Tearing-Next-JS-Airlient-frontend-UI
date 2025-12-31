
import "./globals.css";
import type { ReactNode } from "react";
import Sidebar from "@/app/Components/pages/dashboard/Sidebar";

export const metadata = {
  title: "AIRLIENT - Dashboard",
  description: "Admin dashboard",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="">
        <div className="min-h-screen flex">
            <Sidebar />
          <main className="flex-1 transition-all">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
