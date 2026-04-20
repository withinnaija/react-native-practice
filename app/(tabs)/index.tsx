import { Link } from "expo-router";
import { styled } from "nativewind";
import { Text } from "react-native";
import { SafeAreaView as RNSaveAreaView } from "react-native-safe-area-context";
import TabLayout from "../(tabs)/_layout";
import "../../global.css";

const SafeAreaView = styled(RNSaveAreaView);
export default function App() {
  return (
    <SafeAreaView className="flex-1 p-5 bg-background">
      <Text className="text-7xl font-sans-extrabold text-blue-500">Home</Text>
      <Link
        href="/onbording"
        className="mt-4 font-sans-extrabold rounded bg-primary text-white p-4"
      >
        Go to onboarding
      </Link>
      <Link
        href="/(auth)/sign-in"
        className="mt-4 font-sans-extrabold rounded bg-primary text-white p-4"
      >
        Go to sign-in
      </Link>
      <Link
        href="/(auth)/sign-up"
        className="mt-4 font-sans-extrabold rounded bg-primary text-white p-4"
      >
        Go to sign-up
      </Link>
      <TabLayout />
    </SafeAreaView>
  );
}
