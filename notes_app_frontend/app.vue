<template>
  <div class="min-h-screen app-root">
    <NuxtRouteAnnouncer />
    <NuxtPage />
  </div>
</template>

<script setup lang="ts">
// App-level setup if needed in future
</script>

<style>
/* Ocean Professional Theme CSS Variables */
:root {
  --color-primary: #2563EB; /* blue-600 */
  --color-secondary: #F59E0B; /* amber-500 */
  --color-success: #F59E0B; /* using secondary as success per guide */
  --color-error: #EF4444; /* red-500 */
  --color-bg: #f9fafb; /* gray-50 */
  --color-surface: #ffffff;
  --color-text: #111827; /* gray-900 */

  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;

  --shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
  --shadow-md: 0 4px 10px rgba(0,0,0,0.08);
  --shadow-lg: 0 10px 25px rgba(0,0,0,0.12);

  --transition-fast: 150ms ease;
  --transition: 220ms ease;
  --transition-slow: 350ms ease;
}

html, body, #__nuxt {
  height: 100%;
  background: var(--color-bg);
  color: var(--color-text);
}

.app-root {
  background: radial-gradient(1200px 600px at 10% -10%, rgba(59,130,246,0.08), rgba(0,0,0,0) 60%),
              radial-gradient(900px 500px at 110% 10%, rgba(59,130,246,0.06), rgba(0,0,0,0) 60%),
              linear-gradient(180deg, #ffffff, var(--color-bg) 12%);
}

/* Utility classes for consistent look */
.surface {
  background: var(--color-surface);
  border: 1px solid rgba(17,24,39,0.06);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: var(--radius-sm);
  border: 1px solid rgba(17,24,39,0.08);
  background: #fff;
  color: var(--color-text);
  transition: background var(--transition), border-color var(--transition), box-shadow var(--transition), transform var(--transition-fast);
  cursor: pointer;
}
.btn:hover {
  border-color: rgba(17,24,39,0.16);
  box-shadow: var(--shadow-sm);
}
.btn:active {
  transform: translateY(1px);
}

.btn-primary {
  background: var(--color-primary);
  color: #fff;
  border-color: rgba(37,99,235,0.9);
}
.btn-primary:hover {
  background: #1d4ed8;
}

.btn-danger {
  background: var(--color-error);
  color: #fff;
  border-color: rgba(239,68,68,0.9);
}
.input, .select, .textarea {
  width: 100%;
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  border: 1px solid rgba(17,24,39,0.12);
  background: #fff;
  outline: none;
  transition: border-color var(--transition), box-shadow var(--transition);
}
.input:focus, .select:focus, .textarea:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(37,99,235,0.15);
}
.tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  border-radius: 9999px;
  background: rgba(37,99,235,0.08);
  color: #1f2937;
  border: 1px solid rgba(37,99,235,0.18);
  font-size: 12px;
}

/* Responsive helpers */
.hide-mobile {
  display: none;
}
@media (min-width: 1024px) {
  .hide-mobile {
    display: initial;
  }
}
</style>
