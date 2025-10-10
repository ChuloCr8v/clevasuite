"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { twMerge } from "tailwind-merge";

type Props = {
  children: React.ReactNode;
  className?: string;
};

const AuthLayout = ({ children, className }: Props) => {
  return (
    <section
      className={twMerge(
        "h-screen flex flex-col items-center justify-center bg-gradient-to-b from-primary/10 to-transparent relative overflow-hidden",
        className
      )}
    >
      {/* Decorative gradient blobs */}
      <div className="absolute z-0 top-0 left-0 w-72 h-72 bg-primary/20 rounded-full blur-3xl opacity-60 animate-pulse" />
      <div className="absolute z-0 bottom-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl opacity-50" />

      <div className="grid lg:grid-cols-2 items-center w-full h-full">
        {/* Branding Header */}
        <div className="mb-10 hidden md:flex flex-col items-center justify-center h-full pt-20 z-10">
          {/* <Link href="/" className="flex flex-col items-center">
            <h1 className="text-3xl font-bold text-primary">Rainforest</h1>
            <p className="text-gray-500 text-sm">Amazon Data, Simplified</p>
          </Link> */}
        </div>

        {/* Page Content */}
        <div className="w-full h-full flex flex-col justify-center items-center bg-gradient-to-tr from-background to-transparent px-4 relative z-50">
          <div className="max-w-md w-full flex flex-col  items-center gap-3">
            {children}
            <Link
              href={"/"}
              className="flex items-center gap-2 text-gray-600 dark:text-gray-400 text-sm"
            >
              <ArrowLeft size={18} /> Go Back
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuthLayout;
