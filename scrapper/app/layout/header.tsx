"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { twMerge } from "tailwind-merge";
import { FaBars } from "react-icons/fa";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Button, Dropdown } from "antd";
import { ThemeToggle } from "../components/global/ThemeToggle";

const Header = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [showNav, setShowNav] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const { scrollY } = useScroll();

  // Track scroll direction
  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > lastScrollY && latest > 100) setHidden(true);
    else if (latest < lastScrollY) setHidden(false);
    setLastScrollY(latest);
  });

  // Mobile detection
  useEffect(() => {
    const checkIfMobile = () => setIsMobile(window.innerWidth < 767);
    checkIfMobile();
    window.addEventListener("resize", checkIfMobile);
    return () => window.removeEventListener("resize", checkIfMobile);
  }, []);

  useEffect(() => {
    setShowNav(!isMobile);
  }, [isMobile]);

  const navItems = [
    { title: "Home", link: "/" },
    {
      title: "Tools",
      link: "#tools",
      submenu: [
        { title: "Amazon Scraper", link: "/scrapper" },
        { title: "Video to Voice", link: "/tools/video-to-voice" },
        { title: "Auto Captions", link: "/tools/auto-captions" },
        { title: "Text to Podcast", link: "/tools/text-to-podcast" },
        { title: "Developer Tools", link: "/tools/dev-tools" },
      ],
    },
    // { title: "Pricing", link: "/pricing" },
    { title: "Blog", link: "/blog" },
    { title: "Contact", link: "/contact" },
    // {
    //   title: "Account",
    //   link: "#account",
    //   submenu: [
    //     { title: "Dashboard", link: "/dashboard" },
    //     { title: "Settings", link: "/settings" },
    //     { title: "Logout", link: "/logout" },
    //   ],
    // },
  ];

  return (
    <motion.header
      className={twMerge(
        "w-screen fixed top-10 left-0 z-50 px-4 transition-all duration-300"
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
          "backdrop-blur-lg transition-all duration-300",
          "bg-white/70 border-gray-200 shadow-sm dark:bg-background/60 dark:border-zinc-800 dark:shadow-none",
          showNav && "rounded-xl"
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between w-full md:w-fit max-md:relative z-50">
          <Link
            href="/"
            className="flex items-center space-x-2"
            onClick={() => setShowNav(!isMobile)}
          >
            <span className="text-primary font-black text-2xl">
              Cleva<span className="text-red-600">Suite</span>
            </span>
          </Link>
        </div>

        {/* Navigation */}
        <motion.nav
          initial={{ height: 0, opacity: 0 }}
          animate={{
            opacity: showNav ? 1 : 0,
            height: showNav ? "auto" : 0,
            paddingTop: showNav && isMobile ? 32 : 0,
          }}
          className="w-full md:w-fit md:space-x-6 space-y-4 md:space-y-0 overflow-hidden md:flex items-center"
        >
          {navItems.map((item, index) =>
            item.submenu ? (
              <Dropdown
                key={index}
                menu={{
                  items: item.submenu.map((s, i) => ({
                    key: i,
                    label: (
                      <Link
                        href={s.link}
                        className="text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary"
                      >
                        {s.title}
                      </Link>
                    ),
                  })),
                }}
              >
                <Button
                  className="p-0 font-bold flex items-center gap-2 text-gray-700 md:text-base text-lg dark:text-gray-200"
                  type="text"
                >
                  {item.title}
                  <ChevronDown size={16} />
                </Button>
              </Dropdown>
            ) : (
              <Link
                onClick={() => isMobile && setShowNav(false)}
                href={item.link}
                key={index}
                className={twMerge(
                  "text-lg md:text-sm font-semibold group relative duration-200 block md:pt-1",
                  "text-gray-700 dark:text-gray-200 hover:text-primary dark:hover:text-primary"
                )}
              >
                <div className="flex items-center gap-1">{item.title}</div>
                <div className="w-0 h-[2.5px] bg-primary duration-200 group-hover:w-full"></div>
              </Link>
            )
          )}
        </motion.nav>

        {/* Theme Toggle */}
        <div className="flex items-center gap-4 z-[9999] max-md:absolute right-6 top-3.5">
          <ThemeToggle />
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
