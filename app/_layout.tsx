import "@/global.css";

import { Stack } from "expo-router";

import { AppProviders } from "@/core/providers/AppProviders";
import { useSession } from "@/core/providers/SessionProvider";
import { AnimatedSplashOverlay } from "@/shared/components/animated-icon";

function RootNavigator() {
  const { isAuthenticated } = useSession();

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!isAuthenticated}>
        <Stack.Screen name="(public)" />
      </Stack.Protected>

      <Stack.Protected guard={isAuthenticated}>
        <Stack.Screen name="(protected)" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AppProviders>
      <AnimatedSplashOverlay />
      <RootNavigator />
    </AppProviders>
  );
}
