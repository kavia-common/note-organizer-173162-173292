<template>
  <div class="page">
    <TopNav
      :model-value="searchQuery"
      @update:modelValue="(v) => searchQuery = v"
      @new-note="onNewNote"
      @reset-data="resetAll"
      @toggle-sidebar="sidebarOpen = !sidebarOpen"
    />

    <div class="layout">
      <Sidebar
        :all-tags="allTags"
        :active-tags="activeTags"
        v-model:open="sidebarOpen"
        @update:active-tags="(v: string[]) => activeTags = v"
        @close="sidebarOpen = false"
      />

      <div class="main">
        <NotesList
          :notes="filteredNotes"
          :selected-id="selectedId"
          @select="selectNote"
          @toggle-pin="togglePin"
          @delete="deleteNote"
          @new-note="onNewNote"
        />
        <NoteEditor
          :note="selectedNote"
          @update="onUpdate"
          @delete="() => selectedNote && deleteNote(selectedNote.id)"
          @toggle-pin="() => selectedNote && togglePin(selectedNote.id)"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import TopNav from '~/components/TopNav.vue';
import Sidebar from '~/components/Sidebar.vue';
import NotesList from '~/components/NotesList.vue';
import NoteEditor from '~/components/NoteEditor.vue';
import { useNotes } from '~/composables/useNotes';

const {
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
  selectNote,
  resetAll,
} = useNotes();

function onNewNote() {
  const n = createNote({ title: 'New note' });
  selectNote(n.id);
}

function onUpdate(updates: any) {
  if (!selectedNote.value) return;
  updateNote(selectedNote.value.id, updates);
}
</script>

<style scoped>
.page {
  max-width: 1400px;
  margin: 0 auto;
}
.layout {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 8px;
}
.main {
  display: grid;
  grid-template-columns: 1fr 1.3fr;
  gap: 8px;
  margin: 12px;
}
@media (max-width: 1279px) {
  .main {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 1023px) {
  .layout {
    grid-template-columns: 1fr;
  }
}
</style>
