import Link from "next/link";
import React, { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

type Props = {
  icon?: any;
  link?: string;
  text: ReactNode;
  className?: string;
  type?: "LINK" | "BUTTON";
  onClick?: () => void;
};

const PrimaryButton = ({
  icon,
  link,
  text,
  className,
  type = "LINK",

  onClick,
}: Props) => {
  return (
    <>
      {type === "LINK" ? (
        <button
          type="button"
          className={twMerge(
            "bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-3 rounded-full font-semibold hover:scale-105 transition-transform shadow-lg shadow-pink-500/30 relative z-10",
            className
          )}
        >
          <Link
            href={link!}
            className="flex items-center justify-center gap-2 w-full font-semibold"
          >
            {text}
            {icon}
          </Link>
        </button>
      ) : (
        <button
          onClick={onClick}
          type="button"
          className={twMerge(
            "bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-3 rounded-full font-semibold hover:scale-105 transition-transform shadow-lg shadow-pink-500/30 relative z-10",
            className
          )}
        >
          <span className="flex items-center justify-center gap-2 w-full font-semibold">
            {text}
            {icon}
          </span>
        </button>
      )}
    </>
  );
};

export default PrimaryButton;
