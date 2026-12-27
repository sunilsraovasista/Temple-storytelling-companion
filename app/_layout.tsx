import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { COLORS } from "../src/theme";
import { LocaleProvider } from "../src/i18n";

export default function RootLayout() {
  return <LocaleProvider>
    <StatusBar style="dark" backgroundColor={COLORS.paper} />
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: COLORS.paper } }} />
  </LocaleProvider>;
}
