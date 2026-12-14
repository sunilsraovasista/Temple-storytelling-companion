import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { COLORS } from "../src/theme";

export default function RootLayout() {
  return <>
    <StatusBar style="dark" backgroundColor={COLORS.paper} />
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: COLORS.paper } }} />
  </>;
}