import React, { useEffect, useMemo, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Note } from '../types';
import { colors, spacing } from '../theme';
import { IconButton, TopBar } from '../components/TopBar';

type Props = {
  note?: Note;
  onBack: () => void;
  onSave: (title: string, content: string) => void;
  onDelete?: () => void;
};

export function EditScreen({ note, onBack, onSave, onDelete }: Props) {
  const [title, setTitle] = useState(note?.title ?? '');
  const [content, setContent] = useState(note?.content ?? '');

  useEffect(() => {
    setTitle(note?.title ?? '');
    setContent(note?.content ?? '');
  }, [note?.id]);

  const isEditing = !!note;

  const save = () => {
    onSave(title, content);
    onBack();
  };

  const confirmDelete = () => {
    if (!onDelete) return;
    Alert.alert('Delete note?', 'This action cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => { onDelete(); onBack(); } },
    ]);
  };

  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.select({ ios: 'padding', android: undefined })}>
      <TopBar
        title={isEditing ? 'Edit Note' : 'New Note'}
        left={<IconButton label="←" onPress={onBack} color={colors.text} />}
        right={
          <View style={{ flexDirection: 'row' }}>
            {isEditing && <IconButton label="🗑" onPress={confirmDelete} color={colors.danger} />}
            <IconButton label="✔" onPress={save} color={colors.success} />
          </View>
        }
      />
      <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
        <TextInput
          placeholder="Title"
          placeholderTextColor={colors.subtext}
          value={title}
          onChangeText={setTitle}
          style={styles.title}
          accessibilityLabel="Note title"
        />
        <TextInput
          placeholder="Write your note here..."
          placeholderTextColor={colors.subtext}
          value={content}
          onChangeText={setContent}
          style={styles.content}
          multiline
          textAlignVertical="top"
          accessibilityLabel="Note content"
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  body: { padding: spacing(2), gap: spacing(2) },
  title: {
    color: colors.text,
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    fontSize: 18,
    fontWeight: '700',
    paddingHorizontal: spacing(2),
    paddingVertical: spacing(1.5),
  },
  content: {
    color: colors.text,
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    fontSize: 16,
    minHeight: 300,
    padding: spacing(2),
  },
});
