import useStore from '@/store/useStore';
import { router, useLocalSearchParams, useNavigation } from 'expo-router';
import React from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function TodoDetail() {
  const { id } = useLocalSearchParams();
  const numericId = Number(id);
  const navigation = useNavigation();
  const { todos, toggleTodo, deleteTodo, toggleFavorite, togglePin, updateTodo } = useStore();
  const todo = todos.find((t) => t.id === numericId);

  const [editing, setEditing] = React.useState(false);
  const [title, setTitle] = React.useState(todo?.title || '');
  const [description, setDescription] = React.useState(todo?.description || '');

  const handleDelete = () => {
    Alert.alert('Delete Todo', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteTodo(numericId);
          router.replace('/');
        },
      },
    ]);
  };

  const saveEdits = () => {
    if (!title.trim()) return;
    updateTodo(numericId, { title: title.trim(), description: description.trim() });
    setEditing(false);
  };

  React.useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={() => router.push(`/todo/edit/${numericId}`)}>
          <Text style={{ color: '#2563EB', fontWeight: '600' }}>Edit</Text>
        </TouchableOpacity>
      ),
      title: 'Todo',
    });
  }, [navigation, numericId]);

  return (
    <View style={styles.container}>
      {!todo ? (
        <>
          <Text style={styles.muted}>Todo not found.</Text>
          <TouchableOpacity style={styles.backButton} onPress={() => router.replace('/')}> 
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>
        </>
      ) : editing ? (
        <>
          <TextInput
            style={styles.input}
            placeholder="Title"
            value={title}
            onChangeText={setTitle}
          />
          <TextInput
            style={[styles.input, { height: 120, textAlignVertical: 'top' }]}
            placeholder="Description"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={6}
          />
          <View style={[styles.row, { marginBottom: 12 }]}>
            <TouchableOpacity style={styles.primary} onPress={saveEdits}>
              <Text style={styles.primaryText}>Save</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondary} onPress={() => setEditing(false)}>
              <Text style={styles.secondaryText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <>
          <Text style={styles.title}>{todo.title}</Text>
          {!!todo.description && (
            <Text style={styles.description}>{todo.description}</Text>
          )}
          {/* <TouchableOpacity style={[styles.secondary, { marginBottom: 12 }]} onPress={() => setEditing(true)}>
            <Text style={styles.secondaryText}>Edit</Text>
          </TouchableOpacity> */}
        </>
      )}

      {!!todo && (
        <>
          <View style={styles.row}>
            <TouchableOpacity style={styles.primary} onPress={() => toggleTodo(todo.id)}>
              <Text style={styles.primaryText}>{todo.completed ? 'Mark Incomplete' : 'Mark Complete'}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.danger} onPress={handleDelete}>
              <Text style={styles.dangerText}>Delete</Text>
            </TouchableOpacity>
          </View>
          <View style={[styles.row, { marginTop: 12 }]}>
            <TouchableOpacity style={styles.secondary} onPress={() => toggleFavorite(todo.id)}>
              <Text style={styles.secondaryText}>{todo.favorite ? 'Unfavorite' : 'Favorite'}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondary} onPress={() => togglePin(todo.id)}>
              <Text style={styles.secondaryText}>{todo.pinned ? 'Unpin' : 'Pin'}</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#111827',
  },
  description: {
    fontSize: 16,
    color: '#374151',
    marginBottom: 24,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  primary: {
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    flex: 1,
    alignItems: 'center',
  },
  primaryText: {
    color: '#fff',
    fontWeight: '600',
  },
  secondary: {
    backgroundColor: '#111827',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  secondaryText: {
    color: '#fff',
    fontWeight: '600',
  },
  danger: {
    backgroundColor: '#DC2626',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    flex: 1,
    alignItems: 'center',
  },
  dangerText: {
    color: '#fff',
    fontWeight: '600',
  },
  muted: {
    color: '#6B7280',
    marginBottom: 12,
  },
  backButton: {
    backgroundColor: '#2563EB',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    alignSelf: 'flex-start'
  },
  backText: {
    color: '#fff',
    fontWeight: '600'
  }
  ,
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    color: '#111827',
    marginBottom: 10,
  }
});
