"use client";

import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "../components/theme-provider";
import AntdThemeProvider from "./AntdProviderWrapper";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
        <AntdThemeProvider>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: "#333",
                color: "#fff",
                fontSize: "0.9rem",
              },
            }}
          />
        </AntdThemeProvider>
      </ThemeProvider>
    </>
  );
}
