import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB", // خلفية فاتحة مريحة
    alignItems: "center",
    paddingBottom: 20,
    paddingTop: 40,
  },

  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB", // رمادي فاتح
    width: "90%",
    marginVertical: 10,
    height: 50,
    paddingHorizontal: 15,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    fontSize: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },

  submitBtn: {
    width: "60%",
    backgroundColor: "#2563EB", // أزرق جميل وواضح
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 15,
    borderRadius: 12,
    marginTop: 10,
    shadowColor: "#2563EB",
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 4,
  },

  text: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
    letterSpacing: 1,
    textTransform: "uppercase",
  },

  dividerLine: {
    height: 1,
    width: "90%",
    backgroundColor: "#E5E7EB",
    marginVertical: 20,
  },

  filterContainer: {
    flexDirection: "row",
    width: "90%",
    justifyContent: "space-between",
  },

  filterBtn: {
    width: "30%",
    backgroundColor: "#FFFFFF",
    height: 42,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#9CA3AF",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },

  filterText: {
    color: "#1F2937",
    fontSize: 15,
    fontWeight: "600",
  },

  activeFilterBtn: {
    width: "30%",
    backgroundColor: "#2563EB",
    height: 42,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#2563EB",
    shadowColor: "#2563EB",
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 3,
  },

  activeFilterText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },

  todosContainer: {
    marginTop: 10,
    width: "90%",
  },

  doneTodo: {
    textDecorationLine: "line-through",
    color: "#9CA3AF",
  },
  todoBox: {
    backgroundColor: "#FFFFFF",
    width: "90%",
    borderRadius: 12,
    padding: 15,
    marginVertical: 6,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  todoTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },

  todoDesc: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 3,
  },

  todoActions: {
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
  },
});

export default styles;
