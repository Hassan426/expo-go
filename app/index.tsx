import { useAuth } from "@/providers/AuthProvider";
import React from "react";
import { Button, StyleSheet, View } from "react-native";

const SignUp = () => {
  const { signIn } = useAuth();
  return (
    <View style={{ justifyContent: "space-between" }}>
      <Button title="Sign up" onPress={() => signIn()} />
    </View>
  );
};

export default SignUp;

const styles = StyleSheet.create({});
