import React from "react";
import { View, Text } from "react-native";
import styles from "./Style";

export default function TodoDetails({ route }) {
  const { todo } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Todo Details</Text>
      <Text style={styles.todoTitle}>{todo.title}</Text>
      <Text style={styles.todoDesc}>{todo.desc}</Text>
      <Text>Status: {todo.completed ? "✅ Completed" : "⏳ Pending"}</Text>
    </View>
  );
}
