import { useCallback, useEffect, useMemo, useState } from 'react';
import { Note } from './types';
import { loadNotes, saveNotes } from './storage';
import 'react-native-get-random-values';
import { v4 as uuidv4 } from 'uuid';

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const initial = await loadNotes();
      setNotes(initial);
      setLoading(false);
    })();
  }, []);

  useEffect(() => {
    if (!loading) {
      saveNotes(notes);
    }
  }, [notes, loading]);

  const addNote = useCallback((title: string, content: string) => {
    const now = Date.now();
    const n: Note = { id: uuidv4(), title: title.trim() || 'Untitled', content, createdAt: now, updatedAt: now };
    setNotes((prev) => [n, ...prev]);
    return n.id;
  }, []);

  const updateNote = useCallback((id: string, updates: Partial<Pick<Note, 'title' | 'content'>>) => {
    setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, ...updates, updatedAt: Date.now() } : n)));
  }, []);

  const deleteNote = useCallback((id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const getNote = useCallback((id: string) => notes.find((n) => n.id === id), [notes]);

  const sortedNotes = useMemo(() => {
    return [...notes].sort((a, b) => b.updatedAt - a.updatedAt);
  }, [notes]);

  return { notes: sortedNotes, addNote, updateNote, deleteNote, getNote, loading };
}
