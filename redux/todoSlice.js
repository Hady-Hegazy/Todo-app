import { createSlice } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";

const initialState = {
  todos: [],
};

const todoSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    setTodos(state, action) {
      state.todos = action.payload;
    },
    addTodo(state, action) {
      state.todos.push(action.payload);
      saveToStorage(state.todos);
    },
    deleteTodo(state, action) {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload);
      saveToStorage(state.todos);
    },
    toggleTodo(state, action) {
      state.todos = state.todos.map((todo) =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      );
      saveToStorage(state.todos);
    },
  },
});

// 🔥 دالة حفظ في AsyncStorage (من داخل الـ slice)
async function saveToStorage(todos) {
  try {
    await AsyncStorage.setItem("todos", JSON.stringify(todos));
  } catch (e) {
    console.log("Error saving todos:", e);
  }
}

// ✅ دالة تحميل من AsyncStorage
export const loadTodosFromStorage = () => async (dispatch) => {
  try {
    const data = await AsyncStorage.getItem("todos");
    if (data) {
      dispatch(setTodos(JSON.parse(data)));
    }
  } catch (e) {
    console.log("Error loading todos:", e);
  }
};

export const { addTodo, deleteTodo, toggleTodo, setTodos } = todoSlice.actions;
export default todoSlice.reducer;
