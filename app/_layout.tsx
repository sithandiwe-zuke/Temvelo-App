import { Stack } from "expo-router";
import "global.css";

export default function RootLayout() {
  return (
    <Stack initialRouteName="welcome">
      <Stack.Screen name="welcome" options={{ headerShown: false }} />
      <Stack.Screen name="login" options={{ title: "Login" }} />
      <Stack.Screen name="index" options={{ headerShown: false }} />
    </Stack>
  );
}