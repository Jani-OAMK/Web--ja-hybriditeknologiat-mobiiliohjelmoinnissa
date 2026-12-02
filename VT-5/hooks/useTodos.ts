import { useState, useReducer } from "react";
import type { Todo } from "../types/Todos";

type TodoAction =
  | { type: "ADD"; text: string }
  | { type: "REMOVE"; id: number }
  | { type: "TOGGLE"; id: number };

const todoReducer = (state: Todo[], action: TodoAction): Todo[] => {
  switch (action.type) {
    case "ADD":
      return [
        ...state,
        { id: Date.now() + 1, text: action.text, completed: false },
      ];

    case "REMOVE":
      return state.filter((task) => task.id !== action.id);

    case "TOGGLE":
      return state.map((task) =>
        task.id === action.id ? { ...task, completed: !task.completed } : task,
      );

    default:
      return state;
  }
};

export function useTodos() {
  const [input, setInput] = useState<string>("");
  const [tasks, dispatch] = useReducer(todoReducer, []);

  const addTask = () => {
    if (!input.trim()) return;
    dispatch({ type: "ADD", text: input.trim() });
    setInput("");
  };
  const deleteTask = (id: number) => {
    dispatch({ type: "REMOVE", id });
  };
  const toggleTask = (id: number) => {
    dispatch({ type: "TOGGLE", id });
  };

  return { tasks, input, setInput, addTask, toggleTask, deleteTask };
}