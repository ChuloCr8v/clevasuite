"use client";

import React, { ReactNode, Suspense, useEffect } from "react";
import Footer from "./footer";
import { useRouter } from "next/navigation";
import Header from "../components/scrapper/layout/Header";

type Props = {
  children: ReactNode;
};

const Layout = ({ children }: Props) => {
  const router = useRouter();

  useEffect(() => {
    router.push("/scrapper");
  }, []);
  return (
    <div>
      <Header />
      {children}
      <Footer />
    </div>
  );
};

export default Layout;
