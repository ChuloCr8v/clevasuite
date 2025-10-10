"use client";

import React from "react";
import { ConfigProvider, theme as antdTheme } from "antd";
import { useTheme } from "next-themes";

const { darkAlgorithm, defaultAlgorithm } = antdTheme;

const AntdThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const { theme: resolvedTheme } = useTheme();

  const darkMode = resolvedTheme === "dark";
  const textColor = darkMode ? "white" : "black";

  return (
    <ConfigProvider
      theme={{
        algorithm: darkMode ? darkAlgorithm : defaultAlgorithm,
        token: {
          colorPrimary: "#1677ff",
          borderRadius: 8,
        },
        components: {
          Select: {
            selectorBg: "transparent",
          },
          Input: {
            colorBgMask: "transparent",
          },
          Form: {
            itemMarginBottom: 16,
          },
        },
      }}
    >
      {children}
    </ConfigProvider>
  );
};

export default AntdThemeProvider;
