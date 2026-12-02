import { StatusBar } from "expo-status-bar";
import { FlatList, StyleSheet, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
//npx expo install react-native-safe-area-context
import Header from "./components/Header";
import Row from "./components/Row";
import type { Todo } from "./types/Todos";
import { useTodos } from "./hooks/useTodos";

export default function App() {
  const { tasks, input, setInput, addTask, toggleTask, deleteTask } =
    useTodos();

  return (
    <SafeAreaView style={styles.container}>
      <Header />
      <TextInput
        style={styles.input}
        value={input}
        onChangeText={setInput}
        placeholder="Enter task"
        onSubmitEditing={addTask}
      />
      <FlatList<Todo>
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Row item={item} onToggle={toggleTask} onDelete={deleteTask} />
        )}
      />
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  input: {
    marginHorizontal: 16,
    padding: 8,
    marginBottom: 8,
  },
});
