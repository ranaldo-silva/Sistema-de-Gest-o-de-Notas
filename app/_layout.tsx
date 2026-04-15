import { Stack } from "expo-router";
import { AuthProvider } from "./auth/AuthContext";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <AuthProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: "#1a1a2e",
          },
          headerTintColor: "#fff",
          headerTitleStyle: {
            fontWeight: "bold",
          },
          contentStyle: {
            backgroundColor: "#16213e",
          },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="home" options={{ title: "Meus Alunos" }} />
        <Stack.Screen name="novo-aluno" options={{ title: "Novo Aluno" }} />
        <Stack.Screen name="aluno/[id]" options={{ title: "Notas e Médias" }} />
      </Stack>
    </AuthProvider>
  );
}
