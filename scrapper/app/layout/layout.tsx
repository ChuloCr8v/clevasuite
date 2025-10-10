"use client";

import React, { ReactNode } from "react";
import Header from "../components/scrapper/layout/Header";
import { usePathname } from "next/navigation"; // ✅ better for Next.js routing
import Footer from "../components/scrapper/footer";

type Props = {
  children: ReactNode;
};

const Layout = ({ children }: Props) => {
  const pathname = usePathname();
  const showLayout = !pathname.includes("auth"); // ✅ instantly reactive on route change

  return (
    <div className="text-gray-600 dark:text-gray-500">
      {showLayout && <Header />}
      {children}
      {showLayout && <Footer />}
    </div>
  );
};

export default Layout;
