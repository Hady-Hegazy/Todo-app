import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { Ionicons } from "@expo/vector-icons";
import styles from "./Style";
import {
  addTodo,
  deleteTodo,
  toggleTodo,
  loadTodosFromStorage,
} from "../redux/todoSlice";

export default function Home({ navigation }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const todos = useSelector((state) => state.todos.todos);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(loadTodosFromStorage());
  }, [dispatch]);

  function handleAdd() {
    if (title.trim() === "") return;
    const newTodo = {
      id: Date.now().toString(),
      title,
      desc,
      completed: false,
    };
    dispatch(addTodo(newTodo));
    setTitle("");
    setDesc("");
  }

  return (
    <View style={styles.container}>
      <Text style={[styles.header, { fontSize: 26, fontWeight: "bold" }]}>
        TODO APP
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Enter title"
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        style={styles.input}
        placeholder="Enter description"
        value={desc}
        onChangeText={setDesc}
      />

      <TouchableOpacity style={styles.submitBtn} onPress={handleAdd}>
        <Text style={styles.text}>Add Todo</Text>
      </TouchableOpacity>

      <FlatList
        data={todos.filter((t) => !t.completed)}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate("TodoDetails", { todo: item })}
          >
            <View style={styles.todoBox}>
              <View style={{ flex: 1 }}>
                <Text style={styles.todoTitle}>{item.title}</Text>
                {item.desc ? (
                  <Text style={styles.todoDesc}>{item.desc}</Text>
                ) : null}
              </View>

              <View style={styles.todoActions}>
                <TouchableOpacity onPress={() => dispatch(toggleTodo(item.id))}>
                  <Ionicons name="checkmark-circle" size={26} color="#10B981" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => dispatch(deleteTodo(item.id))}>
                  <Ionicons name="trash" size={24} color="#EF4444" />
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
