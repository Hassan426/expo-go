import { Button, Text, View } from "react-native";

import { useRouter } from "expo-router";

export default function Second1Screen() {
  const router = useRouter();

  return (
    <View style={{ marginTop: 100 }}>
      <Text>Seconds1 Screen</Text>
      <Button
        title="Back"
        onPress={() => {
          router.back();
        }}
      />
    </View>
  );
}
