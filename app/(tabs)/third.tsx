import { Button, Text, View } from "react-native";

import { useRouter } from "expo-router";

export default function ThirdScreen() {
  const router = useRouter();

  return (
    <View className="justify-center flex-1 p-4">
      <Text>Third Screen</Text>
      <Button
        title="Back"
        onPress={() => {
          router.back();
        }}
      />
    </View>
  );
}
