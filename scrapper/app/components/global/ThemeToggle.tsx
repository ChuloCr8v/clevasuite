"use client";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "antd";

export const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <Button
      className="!bg-transparent"
      shape="circle"
      onClick={() => {
        setTheme(theme === "light" ? "dark" : "light");
        console.log(theme);
      }}
    >
      <span className="transition-transform duration-500 ease-in-out">
        {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
      </span>
    </Button>
  );
};
