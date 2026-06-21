import { DarkTheme, DefaultTheme, ThemeProvider } from "expo-router";
import type { PropsWithChildren } from "react";
import { useColorScheme } from "react-native";

import { SessionProvider } from "./SessionProvider";

export function AppProviders({ children }: PropsWithChildren) {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <SessionProvider>{children}</SessionProvider>
    </ThemeProvider>
  );
}
