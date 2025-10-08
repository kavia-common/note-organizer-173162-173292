<template>
  <div v-if="note" class="editor surface">
    <div class="editor-header">
      <input
        class="input title-input"
        type="text"
        v-model="draft.title"
        placeholder="Note title"
      />
      <div class="actions">
        <button class="btn" @click="onPinToggle">
          {{ draft.pinned ? 'Unpin' : 'Pin' }}
        </button>
        <button class="btn btn-danger" @click="onDelete">Delete</button>
      </div>
    </div>

    <div class="meta">
      <span>Created: {{ formatTime(note.createdAt) }}</span>
      <span>Updated: {{ formatTime(note.updatedAt) }}</span>
    </div>

    <textarea
      class="textarea content-input"
      v-model="draft.content"
      rows="14"
      placeholder="Write your note here... (Markdown-friendly)"
    ></textarea>

    <div class="tags-section">
      <div class="section-title">Tags</div>
      <div class="tag-input-row">
        <input
          v-model="tagInput"
          @keydown.enter.prevent="addTag"
          class="input"
          placeholder="Add a tag and press Enter"
        />
        <button class="btn" @click="addTag">Add</button>
      </div>
      <div class="tags">
        <span v-for="t in draft.tags" :key="t" class="tag">
          {{ t }}
          <button class="remove" @click="removeTag(t)" title="Remove tag">×</button>
        </span>
      </div>
    </div>

    <div class="save-hint" role="status">{{ saveStatus }}</div>
  </div>
  <div v-else class="editor surface empty">
    Select or create a note to begin editing.
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import type { Note } from '~/types/note';

// PUBLIC_INTERFACE
/**
 * NoteEditor props and events
 * Props:
 *  - note: Note | null
 * Emits:
 *  - update(title/content/tags/pinned) via parent-controlled update calls
 *  - delete
 *  - toggle-pin
 */
const props = defineProps<{
  note: Note | null
}>();
const emit = defineEmits<{
  (e: 'update', updates: Partial<Note>): void
  (e: 'delete'): void
  (e: 'toggle-pin'): void
}>();

const draft = ref<Note | null>(null);
const tagInput = ref('');
const saveStatus = ref('Autosaved');

watch(
  () => props.note,
  (n) => {
    draft.value = n ? { ...n } : null;
  },
  { immediate: true }
);

// Autosave when draft changes (debounced)
let timer: number | null = null;
watch(
  draft,
  (d) => {
    if (!d) return;
    saveStatus.value = 'Saving...';
    if (timer) window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      emit('update', {
        title: d.title,
        content: d.content,
        tags: d.tags,
        pinned: d.pinned,
      });
      saveStatus.value = 'Autosaved';
    }, 400);
  },
  { deep: true }
);

function addTag() {
  const v = tagInput.value.trim();
  if (!v || !draft.value) return;
  if (!draft.value.tags.includes(v)) {
    draft.value.tags = [...draft.value.tags, v];
  }
  tagInput.value = '';
}

function removeTag(t: string) {
  if (!draft.value) return;
  draft.value.tags = draft.value.tags.filter((x) => x !== t);
}

function onDelete() {
  emit('delete');
}

function onPinToggle() {
  if (!draft.value) return;
  draft.value.pinned = !draft.value.pinned;
  emit('toggle-pin');
}

function formatTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString();
}
</script>

<style scoped>
.editor {
  padding: 16px;
  margin: 12px;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}
.editor.empty {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 240px;
  color: #6b7280;
}
.editor-header {
  display: flex;
  align-items: center;
  gap: 10px;
}
.title-input {
  font-size: 18px;
  font-weight: 600;
}
.actions {
  margin-left: auto;
  display: flex;
  gap: 8px;
}
.meta {
  margin: 8px 0 12px;
  color: #6b7280;
  display: flex;
  gap: 16px;
  font-size: 12px;
}
.content-input {
  min-height: 280px;
  resize: vertical;
}
.tags-section {
  margin-top: 12px;
}
.section-title {
  font-weight: 600;
  margin-bottom: 6px;
}
.tag-input-row {
  display: flex;
  gap: 8px;
  margin-bottom: 8px;
}
.tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
.tag {
  position: relative;
  padding-right: 22px;
}
.tag .remove {
  position: absolute;
  right: 6px;
  top: 2px;
  border: none;
  background: transparent;
  color: #374151;
  cursor: pointer;
}
.save-hint {
  margin-top: 8px;
  font-size: 12px;
  color: #6b7280;
}
</style>
