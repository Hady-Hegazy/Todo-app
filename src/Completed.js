import React, { useState, useCallback } from "react";
import { View, Text, FlatList } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";
import styles from "./Style";

export default function Completed() {
  const [completedTodos, setCompletedTodos] = useState([]);

  // كل مرة تفتح الصفحة من جديد، هتعمل تحميل تلقائي للمهمات المنتهية
  useFocusEffect(
    useCallback(() => {
      getCompletedTodos();
    }, [])
  );

  const getCompletedTodos = async () => {
    try {
      const todosData = await AsyncStorage.getItem("todos");
      if (todosData) {
        const todos = JSON.parse(todosData);
        const completed = todos.filter((todo) => todo.completed === true);
        setCompletedTodos(completed);
      } else {
        setCompletedTodos([]);
      }
    } catch (error) {
      console.log("Error loading completed todos:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>✅ Completed Todos</Text>

      {completedTodos.length === 0 ? (
        <Text style={{ textAlign: "center", color: "#888", marginTop: 20 }}>
          No completed todos yet.
        </Text>
      ) : (
        <FlatList
          data={completedTodos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.todoBox}>
              <Text
                style={[
                  styles.todoTitle,
                  { textDecorationLine: "line-through" },
                ]}
              >
                {item.title}
              </Text>
              <Text style={{ color: "#666" }}>{item.desc}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}
