import React, { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

type Props = {
  children: ReactNode;
  className?: string;
};

const CardWrapper = ({ children, className }: Props) => {
  return (
    <div
      className={twMerge(
        "bg-gradient-to-b from-white/30 to-transparent dark:from-primary/5 backdrop-blur-xl border border-gray-300 dark:border-zinc-600/70 p-6 rounded-xl shadow-lg w-full text-center",
        className
      )}
    >
      {children}
    </div>
  );
};

export default CardWrapper;
