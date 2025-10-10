"use client";

import React, { ReactNode, Suspense, useEffect } from "react";
import Footer from "./footer";
import Header from "../components/scrapper/layout/Header";

type Props = {
  children: ReactNode;
};

const Layout = ({ children }: Props) => {
  return (
    <div>
      <Header />
      {children}
      <Footer />
    </div>
  );
};

export default Layout;
