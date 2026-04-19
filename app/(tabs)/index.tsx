import { styled } from "nativewind";
import { Text } from "react-native";
import { SafeAreaView as RNSaveAreaView } from "react-native-safe-area-context";
import TabLayout from "../(tabs)/_layout";
import "../../global.css";

const SafeAreaView = styled(RNSaveAreaView);
export default function App() {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-bold text-blue-500">
        Welcome to Nativewind!
      </Text>
      <TabLayout />
    </SafeAreaView>
  );
}
