import { Link } from "expo-router";

import { ScreenContainer } from "@/shared/components/screen-container";
import { ThemedText } from "@/shared/components/themed-text";

export function OnboardingScreen() {
  return (
    <ScreenContainer>
      <ThemedText type="subtitle">Onboarding</ThemedText>
      <ThemedText themeColor="textSecondary">
        Nội dung onboarding sẽ được phát triển trong feature auth.
      </ThemedText>
      <Link href="/login" replace>
        <ThemedText type="linkPrimary">Về đăng nhập</ThemedText>
      </Link>
    </ScreenContainer>
  );
}
