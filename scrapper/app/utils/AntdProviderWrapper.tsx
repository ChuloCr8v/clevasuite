"use client";

import React from "react";
import { ConfigProvider, theme as antdTheme } from "antd";
import { useTheme } from "next-themes";

const { darkAlgorithm, defaultAlgorithm } = antdTheme;

const AntdThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const { resolvedTheme } = useTheme();

  return (
    <ConfigProvider
      theme={{
        algorithm: resolvedTheme === "dark" ? darkAlgorithm : defaultAlgorithm,
        token: {
          colorPrimary: resolvedTheme === "dark" ? "#00b96b" : "#1677ff",
          borderRadius: 8,
        },
      }}
    >
      {children}
    </ConfigProvider>
  );
};

export default AntdThemeProvider;
