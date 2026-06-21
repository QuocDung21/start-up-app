import { Link } from "expo-router";

import { ScreenContainer } from "@/shared/components/screen-container";
import { ThemedText } from "@/shared/components/themed-text";

export function FilesScreen() {
  return (
    <ScreenContainer>
      <ThemedText type="subtitle">Files</ThemedText>
      <ThemedText themeColor="textSecondary">Danh sách tệp.</ThemedText>
      <Link href="/modal/upload">
        <ThemedText type="linkPrimary">Upload file</ThemedText>
      </Link>
    </ScreenContainer>
  );
}
