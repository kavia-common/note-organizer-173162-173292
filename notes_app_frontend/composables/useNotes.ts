import { ref, computed, watch } from 'vue';
import type { Note, NoteID, NotesFilter } from '~/types/note';

/**
// PUBLIC_INTERFACE
/**
 * useNotes - Client-side notes store with localStorage persistence.
 * TODO: Replace with backend API integration in the future.
 */
export function useNotes() {
  const STORAGE_KEY = 'notes_app_store_v1';
  const SEED_FLAG_KEY = 'notes_app_store_seeded_v1';

  const notes = ref<Note[]>([]);
  const selectedId = ref<NoteID | null>(null);
  const searchQuery = ref<string>('');
  const activeTags = ref<string[]>([]);
  const sidebarOpen = ref<boolean>(false); // for mobile

  function nowISO() {
    return new Date().toISOString();
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Note[];
        notes.value = parsed;
      } else {
        seedIfEmpty();
      }
    } catch {
      // In case of corrupted data
      notes.value = [];
      seedIfEmpty();
    }
  }

  function persist() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes.value));
  }

  function seedIfEmpty() {
    const seeded = localStorage.getItem(SEED_FLAG_KEY);
    if (seeded) return;

    const seed: Note[] = [
      {
        id: crypto.randomUUID(),
        title: 'Welcome to Ocean Notes',
        content:
          'This is your new notes app. Use the left sidebar to browse tags or create folders later.\n\n- Create notes with the New Note button\n- Search notes by title or content\n- Add tags to organize\n- Your data persists in your browser for now\n\nTODO: Backend integration will replace local storage.',
        tags: ['getting-started', 'docs'],
        pinned: true,
        createdAt: nowISO(),
        updatedAt: nowISO(),
      },
      {
        id: crypto.randomUUID(),
        title: 'Meeting Notes - Product Planning',
        content:
          'Agenda:\n1. Define MVP scope\n2. Milestones\n3. Risks\n\nAction items:\n- [ ] Draft PRD\n- [ ] Prepare wireframes\n- [ ] Estimate tasks',
        tags: ['work', 'planning'],
        pinned: false,
        createdAt: nowISO(),
        updatedAt: nowISO(),
      },
      {
        id: crypto.randomUUID(),
        title: 'Personal - Reading List',
        content:
          '- Atomic Habits\n- Deep Work\n- Clean Architecture\n\nNotes: Focus on consistent routines and reducing context switches.',
        tags: ['personal', 'reading'],
        pinned: false,
        createdAt: nowISO(),
        updatedAt: nowISO(),
      },
    ];
    notes.value = seed;
    persist();
    localStorage.setItem(SEED_FLAG_KEY, 'true');
  }

  // Initial load on client
  if (process.client) {
    load();
  }

  // Persist whenever notes change
  watch(notes, persist, { deep: true });

  /** Helper: find by ID */
  function findIndex(id: NoteID) {
    return notes.value.findIndex((n) => n.id === id);
  }

  // PUBLIC_INTERFACE
  /** Create a note. Optimistic: updates local store immediately. */
  function createNote(partial?: Partial<Note>): Note {
    const ts = nowISO();
    const note: Note = {
      id: crypto.randomUUID(),
      title: partial?.title ?? 'Untitled',
      content: partial?.content ?? '',
      tags: partial?.tags ?? [],
      pinned: partial?.pinned ?? false,
      createdAt: ts,
      updatedAt: ts,
    };
    notes.value.unshift(note);
    selectedId.value = note.id;

    // TODO: Backend create API call; sync ID if server overwrites; optimistic retry on failure
    return note;
  }

  // PUBLIC_INTERFACE
  /** Update a note by ID. Returns updated note or null. */
  function updateNote(id: NoteID, updates: Partial<Note>): Note | null {
    const idx = findIndex(id);
    if (idx === -1) return null;
    const current = notes.value[idx];
    const updated: Note = {
      ...current,
      ...updates,
      // Ensure timestamps and invariants
      id: current.id,
      updatedAt: nowISO(),
    };
    notes.value.splice(idx, 1, updated);
    // TODO: Backend update API call (optimistic)
    return updated;
  }

  // PUBLIC_INTERFACE
  /** Delete a note by ID. Returns boolean success. */
  function deleteNote(id: NoteID): boolean {
    const idx = findIndex(id);
    if (idx === -1) return false;
    notes.value.splice(idx, 1);
    if (selectedId.value === id) {
      selectedId.value = notes.value.length ? notes.value[0].id : null;
    }
    // TODO: Backend delete API call (optimistic)
    return true;
  }

  // PUBLIC_INTERFACE
  /** Toggle pin on a note by ID. */
  function togglePin(id: NoteID): Note | null {
    const note = notes.value.find((n) => n.id === id);
    if (!note) return null;
    return updateNote(id, { pinned: !note.pinned });
  }

  // PUBLIC_INTERFACE
  /** Add a tag to a note if absent. */
  function addTag(id: NoteID, tag: string) {
    const note = notes.value.find((n) => n.id === id);
    if (!note) return;
    if (!note.tags.includes(tag)) {
      updateNote(id, { tags: [...note.tags, tag] });
    }
  }

  // PUBLIC_INTERFACE
  /** Remove a tag from a note. */
  function removeTag(id: NoteID, tag: string) {
    const note = notes.value.find((n) => n.id === id);
    if (!note) return;
    updateNote(id, { tags: note.tags.filter((t) => t !== tag) });
  }

  // PUBLIC_INTERFACE
  /** Select a note by ID. */
  function selectNote(id: NoteID | null) {
    selectedId.value = id;
  }

  // PUBLIC_INTERFACE
  /** Reset all data (for debugging) */
  function resetAll() {
    notes.value = [];
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(SEED_FLAG_KEY);
    seedIfEmpty();
  }

  const allTags = computed<string[]>(() => {
    const set = new Set<string>();
    notes.value.forEach((n) => n.tags.forEach((t) => set.add(t)));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  });

  const selectedNote = computed<Note | null>(() => {
    if (!selectedId.value) return null;
    return notes.value.find((n) => n.id === selectedId.value) || null;
  });

  const filteredNotes = computed<Note[]>(() => {
    const filter: NotesFilter = {
      query: searchQuery.value.trim().toLowerCase(),
      tags: activeTags.value,
      sortPinnedFirst: true,
    };

    let list = [...notes.value];

    if (filter.query) {
      list = list.filter((n) => {
        return (
          n.title.toLowerCase().includes(filter.query!) ||
          n.content.toLowerCase().includes(filter.query!)
        );
      });
    }

    if (filter.tags && filter.tags.length) {
      list = list.filter((n) => filter.tags!.every((t) => n.tags.includes(t)));
    }

    list.sort((a, b) => {
      // Pinned first
      if (filter.sortPinnedFirst) {
        if (a.pinned && !b.pinned) return -1;
        if (!a.pinned && b.pinned) return 1;
      }
      // UpdatedAt desc
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });

    return list;
  });

  return {
    notes,
    filteredNotes,
    selectedId,
    selectedNote,
    searchQuery,
    activeTags,
    allTags,
    sidebarOpen,

    createNote,
    updateNote,
    deleteNote,
    togglePin,
    addTag,
    removeTag,
    selectNote,
    resetAll,
  };
}
