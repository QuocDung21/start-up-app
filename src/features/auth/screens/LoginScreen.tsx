import { Link } from "expo-router";
import { Pressable, StyleSheet, TextInput, View } from "react-native";
import { useState } from "react";

import { useSession } from "@/core/providers/SessionProvider";
import { ScreenContainer } from "@/shared/components/screen-container";
import { ThemedText } from "@/shared/components/themed-text";

export function LoginScreen() {
  const { signIn } = useSession();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Handle auth demo
  const handleLogin = ({
    username,
    password,
  }: {
    username: string;
    password: string;
  }) => {
    console.log({
      username,
      password,
    });

    signIn();
  };

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <ThemedText type="subtitle">Đăng nhập</ThemedText>
      </View>

      <View style={styles.formGroup}>
        <TextInput
          value={username}
          onChangeText={setUsername}
          placeholder="Tên đăng nhập"
          placeholderTextColor="#8E8E93"
          selectionColor="#007AFF"
          autoCapitalize="none"
          autoCorrect={false}
          textContentType="username"
          returnKeyType="next"
          style={styles.input}
        />

        <View style={styles.separator} />

        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder="Mật khẩu"
          placeholderTextColor="#8E8E93"
          selectionColor="#007AFF"
          secureTextEntry
          textContentType="password"
          returnKeyType="done"
          style={styles.input}
        />
      </View>

      <Pressable
        onPress={() =>
          handleLogin({
            username,
            password,
          })
        }
        style={({ pressed }) => [
          styles.loginButton,
          pressed && styles.loginButtonPressed,
        ]}
      >
        <ThemedText style={styles.loginButtonText}>Đăng nhập</ThemedText>
      </Pressable>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: 24,
  },

  formGroup: {
    overflow: "hidden",
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 0.5,
    borderColor: "#D1D1D6",
  },

  input: {
    minHeight: 48,
    paddingHorizontal: 14,
    paddingVertical: 10,

    fontSize: 17,
    lineHeight: 22,
    color: "#000000",

    backgroundColor: "#FFFFFF",
  },

  separator: {
    height: 0.5,
    marginLeft: 14,
    backgroundColor: "#D1D1D6",
  },

  loginButton: {
    minHeight: 48,
    marginTop: 24,
    borderRadius: 12,

    alignItems: "center",
    justifyContent: "center",

    backgroundColor: "#007AFF",
  },

  loginButtonPressed: {
    opacity: 0.75,
  },

  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "600",
  },

  registerLink: {
    marginTop: 16,
    alignItems: "center",
  },

  registerLinkText: {
    color: "#007AFF",
    fontSize: 16,
  },
});
