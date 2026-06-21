import { Button } from "react-native";

import { useSession } from "@/core/providers/SessionProvider";
import { ScreenContainer } from "@/shared/components/screen-container";
import { ThemedText } from "@/shared/components/themed-text";

export function SettingsScreen() {
  const { signOut } = useSession();

  return (
    <ScreenContainer>
      <ThemedText type="subtitle">Settings</ThemedText>
      <Button title="Đăng xuất" onPress={signOut} />
    </ScreenContainer>
  );
}
