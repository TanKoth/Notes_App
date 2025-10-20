import { StatusBar } from 'expo-status-bar';
import React, { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useNotes } from './src/useNotes';
import { ListScreen } from './src/screens/ListScreen';
import { EditScreen } from './src/screens/EditScreen';
import { colors } from './src/theme';

export default function App() {
  const { notes, addNote, updateNote, deleteNote, getNote } = useNotes();
  const [route, setRoute] = useState<{ name: 'list' } | { name: 'edit'; id?: string }>({ name: 'list' });

  const openNew = () => setRoute({ name: 'edit' });
  const openExisting = (id: string) => setRoute({ name: 'edit', id });
  const goBack = () => setRoute({ name: 'list' });

  const currentNote = useMemo(() => (route.name === 'edit' && route.id ? getNote(route.id) : undefined), [route, getNote]);

  return (
    <View style={styles.container}>
      {route.name === 'list' ? (
        <ListScreen notes={notes} onAdd={openNew} onOpen={openExisting} />
      ) : (
        <EditScreen
          note={currentNote}
          onBack={goBack}
          onSave={(title, content) => {
            if (currentNote) {
              updateNote(currentNote.id, { title, content });
            } else {
              addNote(title, content);
            }
          }}
          onDelete={currentNote ? () => deleteNote(currentNote.id) : undefined}
        />
      )}
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
});
