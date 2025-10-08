<template>
  <aside
    class="sidebar surface"
    :class="{ open: open }"
    aria-label="Sidebar with tags and folders"
  >
    <div class="header">
      <h3>Browse</h3>
      <button class="btn close-btn hide-desktop" @click="$emit('close')">Close</button>
    </div>

    <div class="section">
      <div class="section-title">Tags</div>
      <div class="tags">
        <button
          class="tag"
          :class="{ active: activeTags.length === 0 }"
          @click="$emit('update:activeTags', [])"
        >
          All
        </button>
        <button
          v-for="t in allTags"
          :key="t"
          class="tag"
          :class="{ active: activeTags.includes(t) }"
          @click="toggleTag(t)"
        >
          {{ t }}
        </button>
      </div>
    </div>

    <div class="section">
      <div class="section-title">Pinned</div>
      <div class="hint">Pinned notes appear at the top.</div>
    </div>

    <div class="footer">
      <small class="muted">Ocean Professional theme</small>
    </div>
  </aside>

  <div class="overlay" :class="{ visible: open }" @click="$emit('close')"></div>
</template>

<script setup lang="ts">
// PUBLIC_INTERFACE
/**
 * Sidebar displays tags and filtering controls.
 * Props:
 *  - allTags: string[]
 *  - activeTags: string[]
 *  - open: boolean (for mobile)
 * Emits:
 *  - update:activeTags (string[])
 *  - close
 */
const props = defineProps<{
  allTags: string[]
  activeTags: string[]
  open: boolean
}>();
const emit = defineEmits<{
  (e: 'update:activeTags', v: string[]): void
  (e: 'close'): void
}>();

function toggleTag(tag: string) {
  const next = new Set(props.activeTags);
  if (next.has(tag)) next.delete(tag);
  else next.add(tag);
  emit('update:activeTags', Array.from(next));
}
</script>

<style scoped>
.sidebar {
  width: 280px;
  min-width: 260px;
  padding: 14px;
  margin: 12px;
  height: calc(100vh - 24px - 64px);
  position: sticky;
  top: 84px; /* below TopNav */
  border-radius: var(--radius-lg);
}
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
.section {
  margin-top: 16px;
}
.section-title {
  font-weight: 600;
  margin-bottom: 8px;
}
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.tag {
  transition: transform var(--transition-fast), box-shadow var(--transition);
}
.tag.active {
  background: var(--color-primary);
  color: #fff;
  border-color: rgba(37,99,235,0.85);
  box-shadow: 0 2px 10px rgba(37,99,235,0.25);
}
.hint {
  font-size: 12px;
  color: #6b7280;
}
.footer {
  position: absolute;
  bottom: 12px;
  left: 14px;
  right: 14px;
  display: flex;
  justify-content: space-between;
  color: #6b7280;
}
.muted {
  color: #6b7280;
}

/* Mobile behavior */
@media (max-width: 1023px) {
  .sidebar {
    position: fixed;
    top: 70px;
    left: 0;
    bottom: 0;
    height: auto;
    transform: translateX(-100%);
    transition: transform var(--transition);
    z-index: 20;
    margin: 0;
    border-radius: 0 12px 12px 0;
  }
  .sidebar.open {
    transform: translateX(0);
  }
  .close-btn {
    display: inline-flex;
  }
  .overlay {
    position: fixed;
    inset: 0;
    background: rgba(17,24,39,0.35);
    opacity: 0;
    pointer-events: none;
    transition: opacity var(--transition);
    z-index: 15;
  }
  .overlay.visible {
    opacity: 1;
    pointer-events: auto;
  }
}
@media (min-width: 1024px) {
  .overlay {
    display: none;
  }
  .close-btn {
    display: none;
  }
}
</style>
