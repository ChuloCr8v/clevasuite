import { Separator } from "@radix-ui/react-separator";
import { Shield, Zap, Clock } from "lucide-react";
import Link from "next/link";
import React from "react";

type Props = {};

const Footer = (props: Props) => {
  return (
    <footer className="py-12">
      <div className="max-w-6xl flex flex-col justify-center items-center  mx-auto px-4 w-full">
        <div className="flex flex-col items-center md:!basis-[150%]">
          <Link href="#hero" className="flex items-center space-x-2">
            <span className="text-primary font-black text-2xl">
              Cleva<span className="text-red-600">Suite</span>
            </span>
          </Link>
          <p className="text-muted-foreground text-sm text-center">
            Smart tools to help creators, developers, and businesses save time
            and grow faster,<br></br> all in one platform.
          </p>
        </div>

        <div className="mt-4 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} ClevaSuite. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
