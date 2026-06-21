import { Link } from "expo-router";

import { ScreenContainer } from "@/shared/components/screen-container";
import { ThemedText } from "@/shared/components/themed-text";

export function HomeScreen() {
  return (
    <ScreenContainer>
      <ThemedText type="subtitle">Home</ThemedText>
      <ThemedText themeColor="textSecondary">
        Expo SDK 56 route shell đã sẵn sàng.
      </ThemedText>
      <Link href="/task/demo">
        <ThemedText type="linkPrimary">Mở task demo</ThemedText>
      </Link>
    </ScreenContainer>
  );
}
