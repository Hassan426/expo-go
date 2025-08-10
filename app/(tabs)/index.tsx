import { useRouter } from "expo-router";
import { Button, Text, View } from "react-native";

export default function IndexScreen() {
  const router = useRouter();
  const canGoBack = router.canGoBack();

  return (
    <View className="justify-center flex-1 p-4">
      <Text>Index Screen</Text>
      <Button title="Push to /home-nested" />
      {canGoBack ? (
        <Button
          title="Back"
          onPress={() => {
            router.back();
          }}
        />
      ) : null}
    </View>
  );
}
