# Ocean Notes - Nuxt Frontend

This is a Nuxt 3 frontend for a notes application using the "Ocean Professional" theme.

Features:
- 3-pane layout: TopNav, Sidebar (tags), NotesList, NoteEditor
- CRUD for notes (title, content, tags, pinned, timestamps)
- Local persistence in localStorage (seed data on first load)
- Search by title/content and filter by tags
- Responsive: collapsible sidebar on mobile
- Smooth transitions, rounded corners, subtle shadows with Ocean palette

Run:
- npm install
- npm run dev (served at port 3000 as configured)

Structure:
- pages/index.vue: Assembles the layout and wires composable
- components/TopNav.vue: Search bar, New Note, Reset Data, Mobile Sidebar toggle
- components/Sidebar.vue: Tag filtering, responsive drawer
- components/NotesList.vue: Filtered notes list, select, pin/unpin, delete
- components/NoteEditor.vue: Edit title/content/tags, pin/unpin, delete
- composables/useNotes.ts: Note store with localStorage persistence (seed data)
- types/note.ts: Shared Note and types
- plugins/persist.client.ts: Placeholder for future client plugins
- assets/styles/theme.css: Theme variables (also declared in app.vue for global CSS var availability)

Notes:
- No backend/API calls are required. This repo uses localStorage for now.
- TODO markers in composable (useNotes.ts) indicate where backend integration will replace the local store with API calls.

Accessibility:
- Basic aria-labels and roles where appropriate; keyboard interactions for inputs/buttons follow defaults.

License:
- For internal development/testing. Integrate with backend later as required.
