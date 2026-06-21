import { ScreenContainer } from "@/shared/components/screen-container";
import { ThemedText } from "@/shared/components/themed-text";

export function TasksScreen() {
  return (
    <ScreenContainer>
      <ThemedText type="subtitle">Tasks</ThemedText>
      <ThemedText themeColor="textSecondary">Danh sách công việc.</ThemedText>
    </ScreenContainer>
  );
}
