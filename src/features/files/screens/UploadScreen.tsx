import { ScreenContainer } from "@/shared/components/screen-container";
import { ThemedText } from "@/shared/components/themed-text";

export function UploadScreen() {
  return (
    <ScreenContainer>
      <ThemedText type="subtitle">Upload</ThemedText>
      <ThemedText themeColor="textSecondary">Chọn tệp để tải lên.</ThemedText>
    </ScreenContainer>
  );
}
