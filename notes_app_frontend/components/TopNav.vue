<template>
  <header class="topnav surface">
    <div class="left">
      <button class="btn hide-desktop" @click="$emit('toggle-sidebar')" aria-label="Toggle sidebar">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M4 6H20M4 12H20M4 18H20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </button>
      <div class="brand">
        <span class="logo-dot" />
        <span class="brand-name">Ocean Notes</span>
      </div>
    </div>

    <div class="center">
      <input
        class="input search"
        type="text"
        :value="modelValue"
        @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        placeholder="Search notes by title or content..."
        aria-label="Search notes"
      />
    </div>

    <div class="right">
      <button class="btn" @click="$emit('new-note')">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
        New Note
      </button>
      <button class="btn" @click="$emit('reset-data')" title="Reset sample data">
        Reset
      </button>
    </div>
  </header>
</template>

<script setup lang="ts">
// PUBLIC_INTERFACE
/**
 * TopNav emits:
 * - update:modelValue (string) for search
 * - new-note
 * - reset-data
 * - toggle-sidebar
 */
defineProps<{
  modelValue: string
}>();
defineEmits<{
  (e: 'update:modelValue', v: string): void
  (e: 'new-note'): void
  (e: 'reset-data'): void
  (e: 'toggle-sidebar'): void
}>();
</script>

<style scoped>
.topnav {
  position: sticky;
  top: 0;
  z-index: 10;
  display: grid;
  grid-template-columns: 1fr minmax(240px, 600px) 1fr;
  gap: 12px;
  align-items: center;
  padding: 10px 14px;
  margin: 12px;
  background: linear-gradient(180deg, #ffffffaa, #ffffff) padding-box,
              radial-gradient(600px 200px at 30% -50%, rgba(37,99,235,0.10), rgba(0,0,0,0)) border-box;
  border: 1px solid rgba(17,24,39,0.06);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  backdrop-filter: saturate(150%) blur(6px);
}
.left, .right {
  display: flex;
  align-items: center;
  gap: 10px;
}
.left .brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
  color: var(--color-text);
}
.logo-dot {
  width: 10px;
  height: 10px;
  background: var(--color-primary);
  border-radius: 50%;
  box-shadow: 0 0 0 6px rgba(37,99,235,0.12);
}
.center {
  display: flex;
}
.search {
  border-radius: 9999px;
}
@media (max-width: 1023px) {
  .topnav {
    grid-template-columns: auto 1fr auto;
  }
}
.hide-desktop {
  display: none;
}
@media (max-width: 1023px) {
  .hide-desktop {
    display: inline-flex;
  }
}
</style>
