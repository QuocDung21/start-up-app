import { Link } from "expo-router";
import { Button } from "react-native";

import { useSession } from "@/core/providers/SessionProvider";
import { ScreenContainer } from "@/shared/components/screen-container";
import { ThemedText } from "@/shared/components/themed-text";

export function LoginScreen() {
  const { signIn } = useSession();

  return (
    <ScreenContainer>
      <ThemedText type="subtitle">Đăng nhập</ThemedText>
      <ThemedText themeColor="textSecondary">
        Session hiện là bản in-memory để kiểm tra protected routes.
      </ThemedText>
      <Button title="Đăng nhập demo" onPress={signIn} />
      <Link href="/onboarding">
        <ThemedText type="linkPrimary">Xem onboarding</ThemedText>
      </Link>
    </ScreenContainer>
  );
}
