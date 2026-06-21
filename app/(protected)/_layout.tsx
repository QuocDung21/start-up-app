import { Stack } from "expo-router";

export default function ProtectedLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="task/[id]" options={{ title: "Task" }} />
      <Stack.Screen
        name="modal/upload"
        options={{ presentation: "modal", title: "Upload" }}
      />
    </Stack>
  );
}
