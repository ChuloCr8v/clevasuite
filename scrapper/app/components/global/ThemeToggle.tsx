"use client";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";

export const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <button
      onClick={() => {
        setTheme(theme === "light" ? "dark" : "light");
        console.log(theme);
      }}
      className="p-2 rounded-full border hover:bg-gray-100 dark:hover:bg-gray-800 transition flex items-center justify-center"
    >
      <span className="transition-transform duration-500 ease-in-out">
        {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
      </span>
    </button>
  );
};
