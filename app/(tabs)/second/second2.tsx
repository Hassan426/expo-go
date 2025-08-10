import { Button, Text, View } from "react-native";

import { useRouter } from "expo-router";

export default function Second2Screen() {
  const router = useRouter();

  return (
    <View>
      <Text>Seconds2 Screen</Text>
      <Button
        title="Back"
        onPress={() => {
          router.back();
        }}
      />
    </View>
  );
}
