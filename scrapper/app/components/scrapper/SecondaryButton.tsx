import Link from "next/link";
import React from "react";
import { twMerge } from "tailwind-merge";

type Props = {
  link: string;
  icon: any;
  text: string;
  className?: string;
};

const SecondaryButton = ({ link, icon, text, className }: Props) => {
  return (
    <button
      type="button"
      className={twMerge(
        "md:max-w-[200px] w-full py-3 border hover:!border-pink-500 border-pink-500/40 hover:text-pink-500 text-pink-500 duration-300 bg-white/20 dark:bg-background/20 backdrop-blur-xl rounded-full  hover:scale-105 transition-transform shadow-lg shadow-pink-500/20 ",
        className
      )}
    >
      <Link
        href={link}
        className="flex items-center gap-2 w-full justify-center text-base font-semibold "
      >
        {text}
        {icon}
      </Link>
    </button>
  );
};

export default SecondaryButton;
