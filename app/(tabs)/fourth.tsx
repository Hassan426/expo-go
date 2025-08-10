import { useRouter } from "expo-router";
import { Button, Text, View } from "react-native";

export default function FourthScreen() {
  const router = useRouter();

  return (
    <View className="justify-center flex-1 p-4">
      <Text>Fourth Screen</Text>
      <Button
        title="Back"
        onPress={() => {
          router.back();
        }}
      />
    </View>
  );
}
