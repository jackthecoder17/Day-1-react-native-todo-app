# Todo App - React Native Learning Guide

Welcome to your first React Native app! This guide will teach you the fundamentals of React Native while building a complete todo application.

## 📱 What We're Building

A todo app with:
- **List Screen**: Shows all your todos
- **Detail Screen**: Shows individual todo details
- **Add/Edit**: Create and modify todos
- **Delete**: Remove todos
- **Navigation**: Move between screens

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- Expo CLI: `npm install -g @expo/cli`
- Expo Go app on your phone (for testing)

### Running the App
```bash
# Install dependencies
npm install

# Start the development server
npm start

# Or run on specific platforms
npm run android  # Android
npm run ios      # iOS
npm run web      # Web browser
```

## 📚 React Native Basics

### 1. Core Components

React Native uses special components instead of HTML elements:

| HTML | React Native | Purpose |
|------|--------------|---------|
| `<div>` | `<View>` | Container (like div) |
| `<p>`, `<span>` | `<Text>` | Text display |
| `<input>` | `<TextInput>` | Text input |
| `<button>` | `<TouchableOpacity>` | Button |
| `<ul>` | `<FlatList>` | Lists |
| `<img>` | `<Image>` | Images |

### 2. Styling

React Native uses JavaScript objects for styling (not CSS):

```javascript
const styles = StyleSheet.create({
  container: {
    flex: 1,           // Takes full height
    padding: 20,       // 20px padding
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  }
});
```

### 3. State Management

Use `useState` hook to manage data that changes:

```javascript
const [todos, setTodos] = useState([]);
const [newTodo, setNewTodo] = useState('');
```

### 4. Navigation

We're using Expo Router for navigation. It's file-based routing:
- `app/index.tsx` → Home screen
- `app/todo/[id].tsx` → Todo detail screen
- `app/add.tsx` → Add todo screen

## 🏗️ Project Structure

```
app/
├── _layout.tsx          # Root layout
├── index.tsx            # Todo list screen
├── add.tsx              # Add todo screen
├── todo/
│   └── [id].tsx         # Todo detail screen
└── (tabs)/              # Tab navigation (optional)
    ├── _layout.tsx
    ├── index.tsx
    └── explore.tsx
```

## 🎯 Step-by-Step Learning Guide

### Step 1: Understanding Your Current Setup

First, let's look at what you already have:

1. **Open `app/index.tsx`** - This is your main screen
2. **Open `app/_layout.tsx`** - This sets up navigation
3. **Run `npm start`** to see your current app

### Step 2: Create Your Todo List Screen

**Your Task**: Modify `app/index.tsx` to show a list of todos

**What you need to learn**:
1. **Import the right components**:
   ```javascript
   import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
   import { Link } from 'expo-router';
   ```

2. **Create state for your todos**:
   ```javascript
   const [todos, setTodos] = useState([
     { id: '1', title: 'Learn React Native', completed: false },
     { id: '2', title: 'Build Todo App', completed: false },
   ]);
   ```

3. **Create a function to render each todo**:
   ```javascript
   const renderTodo = ({ item }) => (
     <TouchableOpacity style={styles.todoItem}>
       <Text>{item.title}</Text>
     </TouchableOpacity>
   );
   ```

4. **Use FlatList to display todos**:
   ```javascript
   <FlatList
     data={todos}
     renderItem={renderTodo}
     keyExtractor={item => item.id}
   />
   ```

**Try this**: Start with just displaying the todos in a simple list. Don't worry about styling yet!

### Step 3: Add Basic Styling

**Your Task**: Make your todo list look good

**What you need to learn**:
1. **Create a StyleSheet**:
   ```javascript
   const styles = StyleSheet.create({
     container: {
       flex: 1,
       padding: 20,
       backgroundColor: '#f5f5f5',
     },
     todoItem: {
       backgroundColor: 'white',
       padding: 15,
       marginBottom: 10,
       borderRadius: 8,
     }
   });
   ```

2. **Apply styles to your components**:
   ```javascript
   <View style={styles.container}>
     <FlatList
       data={todos}
       renderItem={renderTodo}
       keyExtractor={item => item.id}
     />
   </View>
   ```

**Try this**: Add some basic styling to make your todos look like cards!

### Step 4: Add Interactivity

**Your Task**: Make todos clickable to mark as complete

**What you need to learn**:
1. **Create a function to toggle todo completion**:
   ```javascript
   const toggleTodo = (id) => {
     setTodos(todos.map(todo => 
       todo.id === id ? { ...todo, completed: !todo.completed } : todo
     ));
   };
   ```

2. **Add onPress to TouchableOpacity**:
   ```javascript
   <TouchableOpacity 
     style={styles.todoItem}
     onPress={() => toggleTodo(item.id)}
   >
   ```

3. **Style completed todos differently**:
   ```javascript
   <Text style={[
     styles.todoText, 
     item.completed && styles.completedText
   ]}>
     {item.title}
   </Text>
   ```

**Try this**: Make your todos clickable and add strikethrough for completed ones!

### Step 5: Create Add Todo Screen

**Your Task**: Create `app/add.tsx` for adding new todos

**What you need to learn**:
1. **Create the file structure**:
   - Create `app/add.tsx`
   - Import necessary components: `TextInput`, `TouchableOpacity`, `Alert`

2. **Create form state**:
   ```javascript
   const [title, setTitle] = useState('');
   const [description, setDescription] = useState('');
   ```

3. **Create form inputs**:
   ```javascript
   <TextInput
     style={styles.input}
     placeholder="Todo title"
     value={title}
     onChangeText={setTitle}
   />
   ```

4. **Add navigation**:
   ```javascript
   import { router } from 'expo-router';
   
   // To go back
   router.back();
   ```

**Try this**: Create a simple form with title and description inputs!

### Step 6: Create Todo Detail Screen

**Your Task**: Create `app/todo/[id].tsx` for viewing todo details

**What you need to learn**:
1. **Create the folder structure**:
   - Create `app/todo/` folder
   - Create `app/todo/[id].tsx` file

2. **Get the todo ID from the URL**:
   ```javascript
   import { useLocalSearchParams } from 'expo-router';
   
   const { id } = useLocalSearchParams();
   ```

3. **Display todo information**:
   ```javascript
   <Text style={styles.title}>{todo.title}</Text>
   <Text style={styles.description}>{todo.description}</Text>
   ```

**Try this**: Create a detail screen that shows the todo title and description!

### Step 7: Add Navigation Between Screens

**Your Task**: Connect all your screens together

**What you need to learn**:
1. **Add navigation from list to detail**:
   ```javascript
   import { Link } from 'expo-router';
   
   <Link href={`/todo/${item.id}`}>
     <Text>View Details</Text>
   </Link>
   ```

2. **Add navigation from list to add screen**:
   ```javascript
   <Link href="/add">
     <Text>+ Add Todo</Text>
   </Link>
   ```

3. **Add back navigation**:
   ```javascript
   import { router } from 'expo-router';
   
   <TouchableOpacity onPress={() => router.back()}>
     <Text>Back</Text>
   </TouchableOpacity>
   ```

**Try this**: Make sure you can navigate between all your screens!

### Step 8: Add Delete Functionality

**Your Task**: Add ability to delete todos

**What you need to learn**:
1. **Create delete function**:
   ```javascript
   const deleteTodo = () => {
     Alert.alert(
       'Delete Todo',
       'Are you sure?',
       [
         { text: 'Cancel', style: 'cancel' },
         { 
           text: 'Delete', 
           style: 'destructive',
           onPress: () => router.back()
         }
       ]
     );
   };
   ```

2. **Add delete button**:
   ```javascript
   <TouchableOpacity style={styles.deleteButton} onPress={deleteTodo}>
     <Text style={styles.deleteButtonText}>Delete</Text>
   </TouchableOpacity>
   ```

**Try this**: Add a delete button with confirmation dialog!

## 🔧 Key React Native Concepts

### 1. Flexbox Layout
React Native uses Flexbox for layout (similar to CSS Flexbox):

```javascript
const styles = StyleSheet.create({
  container: {
    flex: 1,              // Take full height
    flexDirection: 'row', // Horizontal layout
    justifyContent: 'center', // Center horizontally
    alignItems: 'center',     // Center vertically
  }
});
```

### 2. Touchable Components
For interactive elements, use:
- `TouchableOpacity` - Button with opacity feedback
- `TouchableHighlight` - Button with highlight feedback
- `TouchableWithoutFeedback` - No visual feedback

### 3. Lists
Use `FlatList` for efficient scrolling lists:

```javascript
<FlatList
  data={items}
  renderItem={({ item }) => <ItemComponent item={item} />}
  keyExtractor={item => item.id}
/>
```

### 4. Navigation with Expo Router
- `Link` component for navigation
- `router.push()` for programmatic navigation
- `router.back()` to go back
- `useLocalSearchParams()` to get route parameters

## 🎨 Styling Tips

1. **Use StyleSheet.create()** for better performance
2. **Common properties**:
   - `flex: 1` - Take available space
   - `padding: 20` - Internal spacing
   - `margin: 10` - External spacing
   - `backgroundColor: '#fff'` - Background color
   - `borderRadius: 8` - Rounded corners

3. **Colors**: Use hex codes (`#007AFF`) or named colors (`'white'`)

## 📱 Testing Your App

1. **Expo Go**: Install on your phone, scan QR code
2. **Simulator**: Use iOS Simulator or Android Emulator
3. **Web**: Test in browser with `npm run web`

## 🚀 Next Steps

1. **State Management**: Add Redux or Zustand for complex state
2. **Database**: Integrate with Firebase or SQLite
3. **Animations**: Add React Native Reanimated
4. **Navigation**: Customize with React Navigation
5. **Deployment**: Build for App Store/Play Store

## 📖 Learning Resources

- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)
- [React Native Elements](https://reactnativeelements.com/) - UI components
- [React Native Paper](https://reactnativepaper.com/) - Material Design components

## 🐛 Common Issues

1. **Metro bundler issues**: Clear cache with `npx expo start --clear`
2. **Android build errors**: Check `android.package` in app.json
3. **iOS simulator not working**: Run `npx expo run:ios`

## 🎯 Your Learning Path

**Week 1**: Focus on Steps 1-4 (Basic components, styling, interactivity)
**Week 2**: Focus on Steps 5-8 (Navigation, forms, CRUD operations)
**Week 3**: Add advanced features (animations, better state management)
**Week 4**: Polish and deploy your app

## 💡 Pro Tips

1. **Start Simple**: Don't try to build everything at once
2. **Test Often**: Run your app after each small change
3. **Use Console.log**: Debug with `console.log('your data:', data)`
4. **Read Error Messages**: They usually tell you exactly what's wrong
5. **Ask Questions**: Google is your friend, but understand the solutions

## 🎉 Congratulations!

You're now ready to build your first React Native app! Start with Step 1 and work through each step. Remember, it's okay to make mistakes - that's how you learn!

Happy coding! 🚀

## 📝 Upgrade: Turn This Into a Beautiful Notes App (Interactive Guide)

This section guides you to refactor the todo app into a modern Notes app with a polished UI and persisted state. Follow the steps; try each exercise before peeking at the example snippets.

### 0) Product and Screens
- **Notes List**: grid/cards of notes, search, filter (All, Favorites)
- **Note Editor**: create/edit a note (title, body, favorite toggle)
- **Note Details**: read view with share/delete

Optional niceties: color tags, pinned notes, markdown rendering.

### 1) Design System (keep this consistent)
- **Colors**:
  - Primary `#7C3AED` (violet), Background `#0B0B0F` (dark) or `#F7F7FB` (light)
  - Card `#1A1A22` (dark) or `#FFFFFF` (light), Muted text `#9CA3AF`
- **Typography**: Title 24–28, Subtitle 18, Body 15–16, Caption 12–13
- **Spacing**: 8 scale → 8, 12, 16, 20, 24
- **Radius**: 12 for cards, 8 for inputs, 24 for FAB
- **Shadows**: subtle elevation on Android, shadowOpacity 0.08–0.12 on iOS

Create a `ui` folder later with reusable `Button`, `Card`, `FAB`, `Input`.

### 2) State with Zustand + Persistence
- Keep global store in `store/useStore.tsx`
- Shape your note:
  ```ts
  type Note = { id: string; title: string; body: string; favorite: boolean; updatedAt: number };
  ```
- Add persistence with AsyncStorage (install `@react-native-async-storage/async-storage`).
  - Use Zustand middleware `persist` to save/load automatically.
  - Keys: `notes` for list, or single `app-store` root.

Exercise: Update your store to a `Note[]`, add `addNote`, `updateNote`, `deleteNote`, `toggleFavorite`, and wrap with `persist`.

### 3) Routing Structure (Expo Router)
```
app/
├─ index.tsx          # Notes List
├─ note/
│  ├─ new.tsx         # New Note (Editor)
│  └─ [id].tsx        # Existing Note (Editor/Details)
└─ _layout.tsx        # Header actions (Search, Add)
```

Exercise: Create the folders/files and make each screen render a distinct placeholder so you can navigate around.

### 4) Notes List Screen (UI First)
Goals:
- Header: app title + Add button
- Search input (local state) filtering the list
- Grid or comfy list of `Card`s with note title/preview, favorite star, updated time

Hints:
- Use `FlatList` with `numColumns={2}` for grid or single-column with larger cards
- Truncate body preview to ~2 lines with `numberOfLines={2}`
- Keep items tappable to navigate to `note/[id]`

Exercise: Build the list UI with mock data first, then wire to the store.

### 5) Note Editor Screen
Goals:
- Title `TextInput` (bold, larger), body `TextInput` multiline
- Toolbar: Save, Favorite, Delete (if editing existing)
- Auto-save on blur or explicit Save button

UX Tips:
- Use a floating action area or header-right buttons
- Debounce saves (e.g., 300ms) when typing body

Exercise: Implement create flow in `note/new.tsx`, then update flow in `note/[id].tsx`.

### 6) Beautiful Details and Micro-Interactions
- Press feedback with `TouchableOpacity` and reduced opacity
- Favorite star filled with primary color; animate with scale
- Pull-to-refresh on list (optional)
- Empty states with friendly illustration and CTA

Exercise: Add a simple favorite animation using `Animated` or `react-native-reanimated` later.

### 7) Persistence Wiring (Zustand + AsyncStorage)
Install packages:
```bash
npm install @react-native-async-storage/async-storage
```
Update store to use `persist` middleware.

Pseudo-example (read, don’t paste blindly):
```ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Note = { id: string; title: string; body: string; favorite: boolean; updatedAt: number };
type NotesState = {
  notes: Note[];
  addNote: (note: Note) => void;
  updateNote: (id: string, updates: Partial<Note>) => void;
  deleteNote: (id: string) => void;
  toggleFavorite: (id: string) => void;
};

export const useNotesStore = create<NotesState>()(
  persist(
    (set) => ({ /* ...your implementations... */ }),
    { name: 'notes-store', storage: createJSONStorage(() => AsyncStorage) }
  )
);
```

Exercise: Migrate your existing todo store to this shape, test that notes persist across reloads.

### 8) Polish the UI (Design System Application)
- Apply colors/spacing/typography consistently
- Create `Card`, `Button`, `FAB`, `Input` components for reuse
- Add shadows and rounded corners per system above

Exercise: Replace raw `TouchableOpacity` and inline styles with your design-system components.

### 9) Extra Credit
- Add tags or colors to notes; filter by tag
- Add pinning to show pinned notes first
- Add share/export for a note
- Add markdown preview toggle

### 10) Troubleshooting Checklist
- Alias imports: `@` works via `babel.config.js` and `tsconfig.json`
- Clear cache: `npx expo start --clear`
- Reinstall deps: `rm -rf node_modules package-lock.json && npm install`
- iOS permissions/build: `npx expo run:ios` (if needed)

---

## 🧭 Guided Exercises (Do-Then-Check)
1) Build Notes List UI with mock data, grid layout, favorite toggle (local state)
2) Replace mock data with Zustand state; confirm add/update/delete works
3) Add AsyncStorage persistence; verify survive reload
4) Create `note/new.tsx` and wire create flow with navigation
5) Create `note/[id].tsx` and wire edit/delete/favorite
6) Extract `Card`, `Button`, `FAB`, `Input` components and refactor screens
7) Apply design system fully and add empty-state UX

## ✨ Enhancements Implemented (Professional Touches)

- **Persistence**: Todos/notes stored with Zustand + AsyncStorage middleware
- **UI Kit**: Reusable components in `components/ui/` (`Button`, `Card`, `Input`, `FAB`, `ColorSwatchRow`)
- **Grid List**: Card-based 2-column layout, pinned-first sorting
- **Actions**: Favorite/star, Pin/unpin, Complete/incomplete, Delete
- **Filters**: Search bar, favorites-only toggle
- **Color & Tags**: Choose a color and add comma-separated tags when creating
- **Detail Screen**: Manage complete/delete/favorite/pin

### How to Use Tags and Colors

- On the Add screen, pick a color and enter tags like: `work, personal, urgent`
- On the list, tags display as `#work #personal #urgent`
- Colors tint each card for visual grouping

### Files Updated

- `store/useStore.tsx`: added `color`, `tags`, `pinned`, `favorite` fields; `updateTodo`, `togglePin`, `toggleFavorite`
- `app/index.tsx`: grid, search, favorites toggle, tags display, card colors
- `app/add.tsx`: color picker and tags input
- `app/todo/[id].tsx`: favorite/pin buttons in detail view
- `components/ui/*`: UI kit components for consistent styling

If you want sample references for any step, ask and I’ll provide focused snippets.