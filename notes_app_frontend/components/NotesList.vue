<template>
  <div class="notes-list surface">
    <div class="header">
      <div class="title">Notes</div>
      <button class="btn btn-primary" @click="$emit('new-note')">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
        New
      </button>
    </div>

    <div v-if="notes.length === 0" class="empty">
      No notes found. Try creating a new note.
    </div>

    <ul class="items">
      <li
        v-for="n in notes"
        :key="n.id"
        class="item"
        :class="{ selected: selectedId === n.id }"
        @click="$emit('select', n.id)"
      >
        <div class="row">
          <div class="title-wrap">
            <button
              class="pin-btn"
              :title="n.pinned ? 'Unpin' : 'Pin'"
              @click.stop="$emit('toggle-pin', n.id)"
            >
              <svg v-if="n.pinned" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14 3l7 7-4 1-1 4-7-7 4-1zM3 21l7-7" />
              </svg>
              <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M14 3l7 7-4 1-1 4-7-7 4-1zM3 21l7-7" stroke="currentColor" stroke-width="2"/>
              </svg>
            </button>
            <div class="title">{{ n.title || 'Untitled' }}</div>
          </div>
          <div class="meta">
            <span class="date">{{ formatTime(n.updatedAt) }}</span>
            <button class="btn danger small" @click.stop="$emit('delete', n.id)">Delete</button>
          </div>
        </div>
        <div class="preview">{{ n.content.slice(0, 140) }}</div>
        <div class="tags">
          <span v-for="t in n.tags" :key="t" class="tag">{{ t }}</span>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import type { Note, NoteID } from '~/types/note';

// PUBLIC_INTERFACE
/**
 * NotesList props and events
 * Props:
 *  - notes: Note[]
 *  - selectedId?: NoteID|null
 * Emits:
 *  - select(id: NoteID)
 *  - toggle-pin(id: NoteID)
 *  - delete(id: NoteID)
 *  - new-note()
 */
defineProps<{
  notes: Note[]
  selectedId: NoteID | null
}>();
defineEmits<{
  (e: 'select', id: NoteID): void
  (e: 'toggle-pin', id: NoteID): void
  (e: 'delete', id: NoteID): void
  (e: 'new-note'): void
}>();

function formatTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString();
}
</script>

<style scoped>
.notes-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 14px;
  border-radius: var(--radius-lg);
  height: calc(100vh - 24px - 64px);
  position: sticky;
  top: 84px;
  overflow: hidden;
}
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.items {
  list-style: none;
  margin: 0;
  padding: 0;
  overflow: auto;
}
.item {
  border: 1px solid rgba(17,24,39,0.06);
  border-radius: var(--radius-md);
  padding: 10px;
  margin-bottom: 10px;
  background: #fff;
  transition: box-shadow var(--transition), border-color var(--transition), transform var(--transition-fast);
  cursor: pointer;
}
.item:hover {
  border-color: rgba(17,24,39,0.14);
  box-shadow: var(--shadow-sm);
}
.item.selected {
  outline: 2px solid rgba(37,99,235,0.35);
}
.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.title-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
}
.title {
  font-weight: 600;
}
.meta {
  display: flex;
  align-items: center;
  gap: 8px;
}
.preview {
  color: #4b5563;
  margin-top: 6px;
  font-size: 14px;
}
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 6px;
}
.pin-btn {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  border: 1px solid rgba(17,24,39,0.10);
  background: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: border-color var(--transition), box-shadow var(--transition), transform var(--transition-fast);
}
.pin-btn:hover {
  border-color: rgba(17,24,39,0.25);
  box-shadow: var(--shadow-sm);
}
.btn.small {
  padding: 4px 8px;
  font-size: 12px;
}
.btn.danger {
  background: var(--color-error);
  color: #fff;
  border-color: rgba(239,68,68,0.9);
}
@media (max-width: 1023px) {
  .notes-list {
    position: static;
    height: auto;
  }
}
</style>
