import { ScreenContainer } from "@/shared/components/screen-container";
import { ThemedText } from "@/shared/components/themed-text";

type TaskDetailScreenProps = {
  taskId: string;
};

export function TaskDetailScreen({ taskId }: TaskDetailScreenProps) {
  return (
    <ScreenContainer>
      <ThemedText type="subtitle">Task detail</ThemedText>
      <ThemedText themeColor="textSecondary">ID: {taskId}</ThemedText>
    </ScreenContainer>
  );
}
