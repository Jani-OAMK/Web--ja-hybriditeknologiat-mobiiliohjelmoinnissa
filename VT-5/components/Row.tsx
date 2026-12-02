import {
  Pressable,
  StyleSheet,
  Text,
  Animated,
  PanResponder,
} from "react-native";
import type { Todo } from "../types/Todos";
import { useRef } from "react";

interface TodoRowProps {
  item: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function Row({
  item,
  onToggle,
  onDelete,
}: Readonly<TodoRowProps>) {
  const swipeX = useRef(new Animated.Value(0)).current;
  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) => gesture.dx > 10,
      onPanResponderMove: (_, gesture) => {
        if (gesture.dx > 0) {
          swipeX.setValue(gesture.dx);
        }
      },
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx > 100) {
          Animated.timing(swipeX, {
            toValue: 400,
            duration: 200,
            useNativeDriver: true,
          }).start(() => onDelete(item.id));
        } else {
          Animated.spring(swipeX, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
        }
      },
    }),
  ).current;

  return (
    <Animated.View
      style={{ transform: [{ translateX: swipeX }] }}
      {...panResponder.panHandlers}
    >
      <Pressable
        style={({ pressed }) => [styles.todoRow, pressed && styles.pressedRow]}
        onPress={() => onToggle(item.id)}
        onLongPress={() => onDelete(item.id)}
        delayLongPress={600}
      >
        <Text style={[styles.todoText, item.completed && styles.completedText]}>
          {item.text}
        </Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  todoRow: {
    flexDirection: "row",
    backgroundColor: "#79707070",
    padding: 8,
    marginHorizontal: 16,
    marginBottom: 8,
    borderColor: "#c1c0c0",
    borderWidth: 1,
    borderRadius: 8,
  },
  pressedRow: {
    opacity: 0.6,
  },
  todoText: {
    fontSize: 16,
    flex: 1,
    color: "#000",
  },
  completedText: {
    textDecorationLine: "line-through",
    color: "#0d722386",
    fontSize: 12,
  },
});
