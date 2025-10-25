import React from "react";
import { Platform, SafeAreaView } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import { Provider } from "react-redux"; // ✅ أضف هذا
import { Ionicons } from "@expo/vector-icons";

import Home from "./src/Home";
import Completed from "./src/Completed";
import TodoDetails from "./src/TodoDetails";
import store from "./redux/store"; // ✅ استيراد الـ store

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: Platform.OS === "ios",
        headerTitleAlign: "center",
        headerStyle: { backgroundColor: "#2563EB" },
        headerTintColor: "#FFFFFF",
        headerTitleStyle: { fontWeight: "700" },
      }}
    >
      <Stack.Screen
        name="Home"
        component={Home}
        options={{ title: "Todo List" }}
      />
      <Stack.Screen
        name="TodoDetails"
        component={TodoDetails}
        options={{ title: "Details" }}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaView style={{ flex: 1 }}>
        <NavigationContainer>
          <Tab.Navigator
            screenOptions={({ route }) => ({
              headerShown: false,
              tabBarIcon: ({ color, size, focused }) => {
                let iconName;
                if (route.name === "Home") {
                  iconName = focused ? "home" : "home-outline";
                } else if (route.name === "Completed") {
                  iconName = focused
                    ? "checkmark-done"
                    : "checkmark-done-outline";
                }
                return <Ionicons name={iconName} size={size} color={color} />;
              },
              tabBarActiveTintColor: "#2563EB",
              tabBarInactiveTintColor: "#9CA3AF",
              tabBarStyle: {
                backgroundColor: "#FFFFFF",
                borderTopWidth: 1,
                borderTopColor: "#E5E7EB",
                height: 60,
              },
            })}
          >
            <Tab.Screen
              name="Home"
              component={HomeStack}
              options={{ title: "Todos" }}
            />
            <Tab.Screen name="Completed" component={Completed} />
          </Tab.Navigator>
        </NavigationContainer>
      </SafeAreaView>
    </Provider>
  );
}
