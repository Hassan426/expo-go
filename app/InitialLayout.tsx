import { useAuth } from "@/providers/AuthProvider";
import { Stack } from "expo-router";
import { SafeAreaView } from "react-native";

const InitialLayout = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Stack>
      <SafeAreaView />
      <Stack.Protected guard={isAuthenticated}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack.Protected>
      <Stack.Protected guard={!isAuthenticated}>
        <Stack.Screen name="index" options={{ headerTitle: "Sign Up" }} />
        <Stack.Screen name="login" options={{ headerTitle: "Login" }} />
      </Stack.Protected>
    </Stack>
  );
};

export default InitialLayout;
