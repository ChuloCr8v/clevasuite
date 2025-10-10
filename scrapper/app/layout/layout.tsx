"use client";

import React, { ReactNode, Suspense, useEffect, useState } from "react";
import Footer from "./footer";
import Header from "../components/scrapper/layout/Header";

type Props = {
  children: ReactNode;
};

const Layout = ({ children }: Props) => {
  const [showLayout, setShowLayout] = useState(false);

  useEffect(() => {
    const route = window.location.pathname;

    console.log("first", showLayout);
    setShowLayout(route.includes("auth"));
  }, [showLayout]);

  return (
    <div className="text-gray-600 dark:text-gray-500">
      {showLayout && <Header />}
      {children}
      {showLayout && <Footer />}
    </div>
  );
};

export default Layout;
