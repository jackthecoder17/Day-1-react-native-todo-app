import ColorSwatchRow from '@/components/ui/ColorSwatchRow';
import useStore from '@/store/useStore';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function EditTodo() {
  const { id } = useLocalSearchParams();
  const todoId = Number(id);
  const { todos, updateTodo } = useStore();
  const todo = todos.find(t => t.id === todoId);

  const [title, setTitle] = React.useState(todo?.title || '');
  const [description, setDescription] = React.useState(todo?.description || '');
  const [color, setColor] = React.useState<string>(todo?.color || '#FFFFFF');
  const [tags, setTags] = React.useState<string>((todo?.tags || []).join(', '));

  if (!todo) {
    return (
      <View style={styles.container}>
        <Text style={styles.muted}>Todo not found.</Text>
      </View>
    );
  }

  const onSave = () => {
    if (!title.trim()) {
      Alert.alert('Missing title', 'Please enter a title.');
      return;
    }
    updateTodo(todoId, {
      title: title.trim(),
      description: description.trim(),
      color,
      tags: tags.split(',').map(t => t.trim()).filter(Boolean),
    });
    router.back();
  };

  return (
    <View style={styles.container}>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="Title" />
      <TextInput
        style={[styles.input, { height: 120, textAlignVertical: 'top' }]}
        value={description}
        onChangeText={setDescription}
        placeholder="Description"
        multiline
        numberOfLines={6}
      />
      <ColorSwatchRow value={color} onChange={setColor} />
      <TextInput
        style={styles.input}
        placeholder="Tags (comma separated)"
        value={tags}
        onChangeText={setTags}
      />
      <TouchableOpacity style={styles.primary} onPress={onSave}>
        <Text style={styles.primaryText}>Save</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    color: '#111827',
    marginBottom: 10,
  },
  primary: {
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  primaryText: {
    color: '#fff',
    fontWeight: '600',
  },
  muted: {
    color: '#6B7280',
  },
});


