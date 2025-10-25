import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
interface Todo {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  favorite?: boolean;
  pinned?: boolean;
  color?: string;
  tags?: string[];
}

interface Store {
    todos: Todo[];
    addTodo: (todo: Todo) => void;
    updateTodo: (id: number, updates: Partial<Todo>) => void;
    deleteTodo: (id: number) => void;
    toggleTodo: (id: number) => void;
    toggleFavorite: (id: number) => void;
    togglePin: (id: number) => void;
}
const useStore = create<Store>()(
  persist(
    (set) => ({
      todos: [],
      addTodo: (todo: Todo) => set((state: Store) => ({
        todos: [...state.todos, { ...todo, favorite: false, pinned: false, color: '#FFFFFF', tags: [] }],
      })),
      updateTodo: (id: number, updates: Partial<Todo>) => set((state: Store) => ({
        todos: state.todos.map((t) => (t.id === id ? { ...t, ...updates } : t)),
      })),
      deleteTodo: (id: number) => set((state: Store) => ({
        todos: state.todos.filter((todo: Todo) => todo.id !== id),
      })),
      toggleTodo: (id: number) => set((state: Store) => ({
        todos: state.todos.map((todo: Todo) =>
          todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ),
      })),
      toggleFavorite: (id: number) => set((state: Store) => ({
        todos: state.todos.map((todo: Todo) =>
          todo.id === id ? { ...todo, favorite: !todo.favorite } : todo
        ),
      })),
      togglePin: (id: number) => set((state: Store) => ({
        todos: state.todos.map((todo: Todo) =>
          todo.id === id ? { ...todo, pinned: !todo.pinned } : todo
        ),
      })),
    }),
    {
      name: "todo-store",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ todos: state.todos }),
    }
  )
);

export default useStore;