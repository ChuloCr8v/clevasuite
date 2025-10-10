"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { twMerge } from "tailwind-merge";
import { FaBars } from "react-icons/fa";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { ThemeToggle } from "../../global/ThemeToggle";
import { Button } from "antd";
import { UserRound } from "lucide-react";

const Header = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [showNav, setShowNav] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const { scrollY } = useScroll();

  // Track scroll direction
  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > lastScrollY && latest > 100) {
      // Scrolling down
      setHidden(true);
    } else if (latest < lastScrollY) {
      // Scrolling up
      setHidden(false);
    }
    setLastScrollY(latest);
  });

  // Mobile detection
  useEffect(() => {
    const checkIfMobile = () => setIsMobile(window.innerWidth < 767);
    checkIfMobile();
    window.addEventListener("resize", checkIfMobile);
    return () => window.removeEventListener("resize", checkIfMobile);
  }, []);

  // Auto-show nav on desktop
  useEffect(() => {
    setShowNav(!isMobile);
  }, [isMobile]);

  const navItems = [
    { title: "Features", link: "#features" },
    { title: "Use Cases", link: "#use-cases" },
    { title: "How it works", link: "#how-it-works" },
    { title: "Demo", link: "#demo" },
    { title: "Pricing", link: "#pricing" },
    { title: "Testimonial", link: "#testimonials" },
    { title: "FAQ", link: "#faq" },
  ];

  const user = false;

  return (
    <motion.header
      className={twMerge(
        "w-screen fixed top-10 left-0 z-[9999999] px-4 transition-all duration-300"
      )}
      animate={{
        y: hidden ? -100 : 0,
        opacity: hidden ? 0 : 1,
      }}
      transition={{ type: "spring", damping: 20, stiffness: 100 }}
    >
      <div
        className={twMerge(
          "relative max-w-4xl w-full mx-auto px-8 py-4 flex flex-col md:flex-row items-center md:justify-between overflow-hidden border rounded-full md:rounded-full",
          "backdrop-blur-lg transition-all duration-300 z-50",
          "bg-white/70 border-gray-200 shadow-sm dark:bg-black/30 dark:border-zinc-800 dark:shadow-none",
          showNav && "rounded-xl"
        )}
      >
        {/* Rest of your header content remains the same */}
        <div className="flex items-center justify-between w-full md:w-fit relative z-50">
          <Link
            href="/"
            className="flex items-center space-x-2"
            onClick={() => setShowNav(!isMobile)}
          >
            <span className="text-primary font-black text-2xl">
              P<span className="text-red-600">W</span>
            </span>
          </Link>

          <FaBars
            className={twMerge("text-xl md:hidden")}
            onClick={() => setShowNav(!showNav)}
          />
        </div>

        <motion.nav
          initial={{ height: 0, opacity: 0 }}
          animate={{
            opacity: showNav ? 1 : 0,
            height: showNav ? "auto" : 0,
            paddingTop: showNav && isMobile ? 32 : 0,
          }}
          className="w-full md:w-fit md:space-x-6 space-y-4 h-full md:space-y-0 overflow-hidden md:flex items-center"
        >
          {navItems.map((item, index) => (
            <Link
              onClick={() => isMobile && setShowNav(false)}
              href={item.link}
              key={index}
              className={twMerge(
                "text-lg md:text-sm font-bold md:font-medium hover:text-primary group relative duration-200 block md:pt-1 text-gray-700 dark:text-gray-200"
              )}
            >
              {item.title}
              <div className="w-0 h-[2.5px] bg-primary duration-200 group-hover:w-full"></div>
            </Link>
          ))}
        </motion.nav>
        {/* Theme Toggle */}
        <div className="flex items-center gap-4 z-[9999] max-md:absolute right-6 top-3.5">
          <ThemeToggle />

          <Button shape="circle">
            <Link href={user ? "/dashboard" : "/auth/signin"}>
              <UserRound size={18} />
            </Link>
          </Button>
          <div className="h-9 w-9 rounded-full border hover:bg-gray-100 dark:hover:bg-gray-800 transition flex items-center justify-center md:hidden cursor-pointer">
            <FaBars
              className={twMerge("text-xl  text-gray-700 dark:text-gray-300")}
              onClick={() => setShowNav(!showNav)}
            />
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
