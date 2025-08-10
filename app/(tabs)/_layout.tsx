import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Tabs } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useEffect } from "react";
import { StyleSheet } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

const AnimatedIcon = ({ name, color, size, focused }: any) => {
  const scale = useSharedValue(focused ? 1.2 : 1);

  useEffect(() => {
    scale.value = withSpring(focused ? 1.2 : 1, { damping: 8 });
  }, [focused]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={animatedStyle}>
      <MaterialCommunityIcons name={name} size={size} color={color} />
    </Animated.View>
  );
};

export default function RootLayout() {
  return (
    <>
      <StatusBar style="auto" />
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: stylesConfig.activeColor,
          tabBarInactiveTintColor: stylesConfig.inactiveColor,
          tabBarStyle: styles.tabBar,
          headerStyle: styles.header,
          headerTitleStyle: styles.headerTitle,
        }}
        backBehavior="order"
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarLabel: "Home",
            tabBarIcon: ({ color, size, focused }) => (
              <AnimatedIcon
                name="numeric-1-box-outline"
                color={color}
                size={size}
                focused={focused}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="second"
          options={{
            title: "Second",
            popToTopOnBlur: true,
            tabBarIcon: ({ color, size, focused }) => (
              <AnimatedIcon
                name="numeric-2-box-outline"
                color={color}
                size={size}
                focused={focused}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="third"
          options={{
            title: "Third",
            tabBarIcon: ({ color, size, focused }) => (
              <AnimatedIcon
                name="numeric-3-box-outline"
                color={color}
                size={size}
                focused={focused}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="fourth"
          options={{
            title: "Fourth",
            tabBarBadge: 2,
            tabBarBadgeStyle: styles.badge,
            tabBarIcon: ({ color, size, focused }) => (
              <AnimatedIcon
                name="numeric-4-box-outline"
                color={color}
                size={size}
                focused={focused}
              />
            ),
          }}
        />
      </Tabs>
    </>
  );
}

const stylesConfig = {
  activeColor: "teal",
  inactiveColor: "#8e8e93",
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#fff",
    borderTopWidth: 0,
    elevation: 5,
    height: 60,
    paddingBottom: 4,
  },
  header: {
    backgroundColor: stylesConfig.activeColor,
  },
  headerTitle: {
    fontWeight: "bold",
    color: "#fff",
  },
  badge: {
    backgroundColor: "tomato",
    color: "white",
  },
});
