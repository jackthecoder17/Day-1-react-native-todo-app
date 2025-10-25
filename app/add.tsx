import ColorSwatchRow from '@/components/ui/ColorSwatchRow';
import useStore from '@/store/useStore';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
const Add = () => {
    const [title, setTitle] = useState('');
    const { addTodo } = useStore();
    const [description, setDescription] = useState('');
    const [color, setColor] = useState<string>('#FFFFFF');
    const [tags, setTags] = useState<string>('');
    const router = useRouter();
    const handleAddTodo = () => {
        if (!title.trim()) {
          Alert.alert('Missing title', 'Please enter a todo title.');
          return;
        }
        addTodo({
          id: Date.now(),
          title: title.trim(),
          description: description.trim(),
          completed: false,
          color,
          tags: tags.split(',').map(t => t.trim()).filter(Boolean),
        });
        router.push('/');
    }
  return (
    <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Add Todo</Text>
      <TextInput
        style={styles.input}
        placeholder="Todo title"
        value={title}
        onChangeText={setTitle}
      />
      <ColorSwatchRow value={color} onChange={setColor} />
      <TextInput
        style={styles.input}
        placeholder="Tags (comma separated)"
        value={tags}
        onChangeText={setTags}
      />
      <TextInput
        style={styles.descriptionInput}
        placeholder="Todo description"
        value={description}
        onChangeText={setDescription}
        multiline={true}
      />
      <TouchableOpacity style={styles.button} onPress={handleAddTodo}>
        <Text style={styles.buttonText}>Add Todo</Text>
      </TouchableOpacity>

    </SafeAreaView>
  )
}

export default Add

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,

  },
  descriptionInput: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    height: 100,
    borderRadius: 8,
  },
  button: {
    backgroundColor: "#2563EB",
    padding: 10,
    borderRadius: 8,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
});