/* eslint-disable @next/next/no-img-element */

import { Footer } from "@/layouts/MainLayout/Footer";
import Header from "@/layouts/MainLayout/Header";
import { ReactNode } from "react";

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Header />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  );
}
