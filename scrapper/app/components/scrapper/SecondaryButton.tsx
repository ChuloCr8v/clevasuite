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

const SecondaryButton = ({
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
            "md:max-w-[200px] w-full py-3 border hover:!border-pink-500 border-pink-500/40 hover:text-pink-500 text-pink-500 duration-300 bg-white/20 dark:bg-black/20 backdrop-blur-xl rounded-full  hover:scale-105 transition-transform shadow-lg shadow-pink-500/20 ",
            className
          )}
        >
          <Link
            href={link!}
            className="flex items-center gap-2 w-full justify-center text-base font-semibold "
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
            "md:max-w-[200px] w-full py-3 border hover:!border-pink-500 border-pink-500/40 hover:text-pink-500 text-pink-500 duration-300 bg-white/20 dark:bg-black/20 backdrop-blur-xl rounded-full  hover:scale-105 transition-transform shadow-lg shadow-pink-500/20 ",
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

export default SecondaryButton;
