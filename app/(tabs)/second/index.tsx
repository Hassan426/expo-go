import { Button, Text, View } from "react-native";

import { useRouter } from "expo-router";

const SecondsScreen = () => {
  const router = useRouter();

  return (
    <View>
      <Text>Seconds Screen IndexScreen</Text>
      <Button
        title="Second 1"
        onPress={() => router.push("/(tabs)/second/second1")}
      />
      <Button
        title="Second 2"
        onPress={() => router.push("/(tabs)/second/second2")}
      />
    </View>
  );
};
export default SecondsScreen;
