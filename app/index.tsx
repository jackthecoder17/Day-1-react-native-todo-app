
import Card from "@/components/ui/Card";
import FAB from "@/components/ui/FAB";
import Input from "@/components/ui/Input";
import useStore from "@/store/useStore";
import { Link, router } from "expo-router";
import React from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
interface Todo {
  id: number;
  title: string;
  completed: boolean;
}
export default function Index() {
  const { todos, toggleTodo, toggleFavorite, togglePin } = useStore();
  const [query, setQuery] = React.useState('');
  const [showFav, setShowFav] = React.useState(false);
  const [activeTag, setActiveTag] = React.useState<string | null>(null);

  const allTags: string[] = Array.from(
    new Set(
      todos.flatMap((t: any) => (t.tags && Array.isArray(t.tags) ? t.tags : []))
    )
  );
  const filtered = todos.filter((t: any) => {
    const passesQuery = t.title.toLowerCase().includes(query.toLowerCase());
    const passesFav = showFav ? t.favorite : true;
    const passesTag = activeTag ? (t.tags || []).includes(activeTag) : true;
    return passesQuery && passesFav && passesTag;
  });
  const renderTodo = ({ item }: { item: any }) => (
    <Card style={[styles.card, { backgroundColor: item.color || '#FFFFFF' }]}>
      <TouchableOpacity onPress={() => togglePin(item.id)} style={styles.pinBadge}>
        <Text style={{ color: '#F59E0B' }}>{item.pinned ? '📌' : '📍'}</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => toggleTodo(item.id)}>
        <Text style={[styles.cardTitle, item.completed && styles.completedText]} numberOfLines={2}>
          {item.title}
        </Text>
      </TouchableOpacity>
      {!!(item.tags && item.tags.length) && (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
          {item.tags.map((tag: string) => (
            <View key={tag} style={styles.tagChip}>
              <Text style={styles.tagText}>#{tag}</Text>
            </View>
          ))}
        </View>
      )}
      <View style={styles.cardRow}>
        <TouchableOpacity onPress={() => toggleFavorite(item.id)}>
          <Text style={{ color: item.favorite ? '#F59E0B' : '#6B7280' }}>{item.favorite ? '★ Favorite' : '☆ Favorite'}</Text>
        </TouchableOpacity>
        <Link href={`/todo/${item.id}`} style={styles.detailLink}>Open</Link>
      </View>
    </Card>
  );
  // const toggleTodo = (id: number) => {
  //   setTodos(
  //     todos.map((todo) =>
  //       todo.id === id ? { ...todo, completed: !todo.completed } : todo
  //     )
  //   );
  // };
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Todos</Text>
      <View style={styles.row}>
        <Input
          placeholder="Search todos..."
          value={query}
          onChangeText={setQuery}
          style={{ flex: 1 }}
        />
        <TouchableOpacity style={styles.favToggle} onPress={() => setShowFav(!showFav)}>
          <Text style={{ color: showFav ? '#F59E0B' : '#6B7280' }}>{showFav ? '★' : '☆'}</Text>
        </TouchableOpacity>
      </View>
      {!!allTags.length && (
        <View style={[styles.row, { marginBottom: 16 }]}> 
          <TouchableOpacity
            onPress={() => setActiveTag(null)}
            style={[styles.tagFilterChip, !activeTag && styles.tagFilterChipActive]}
          >
            <Text style={[styles.tagFilterText, !activeTag && styles.tagFilterTextActive]}>All</Text>
          </TouchableOpacity>
          {allTags.map((t) => (
            <TouchableOpacity
              key={t}
              onPress={() => setActiveTag(t === activeTag ? null : t)}
              style={[styles.tagFilterChip, activeTag === t && styles.tagFilterChipActive]}
            >
              <Text style={[styles.tagFilterText, activeTag === t && styles.tagFilterTextActive]}>#{t}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
      {
        filtered.length === 0 ? (
          <Text style={styles.noTodosText}>No todos found</Text>
        ) : (
          <FlatList
            data={[...filtered].sort((a: any, b: any) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0))}
            renderItem={renderTodo}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            columnWrapperStyle={{ gap: 12 }}
            contentContainerStyle={{ paddingBottom: 80 }}
            ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
          /> 
        )
      }
      <FAB onPress={() => router.push('/add')} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  header: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  todoItem: {
    backgroundColor: "white",
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  completedText: {
    textDecorationLine: "line-through",
    color: "gray",
  },
  todoText: {
    color: "black",
  },
  favToggle: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  card: {
    flex: 1,
  },
  pinBadge: {
    position: 'absolute',
    right: 8,
    top: 8,
    zIndex: 1,
  },
  cardTitle: {
    fontSize: 16,
    color: '#111827',
    marginBottom: 12,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tagFilterChip: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  tagFilterChipActive: {
    backgroundColor: '#111827',
    borderColor: '#111827',
  },
  tagFilterText: {
    color: '#374151',
    fontSize: 12,
  },
  tagFilterTextActive: {
    color: '#FFFFFF',
  },
  tagChip: {
    backgroundColor: '#111827',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },
  tagText: {
    color: '#FFFFFF',
    fontSize: 12,
  },
  detailLink: {
    color: '#2563EB',
    fontWeight: '600'
  },
  noTodosText: {
    color: "gray",
    textAlign: "center",
    marginTop: 20,
  },
});
