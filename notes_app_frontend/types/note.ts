export type NoteID = string;

export interface Note {
  id: NoteID;
  title: string;
  content: string;
  tags: string[];
  pinned: boolean;
  createdAt: string; // ISO
  updatedAt: string; // ISO
}

/**
 * PUBLIC_INTERFACE
 */
export interface NotesFilter {
  /** Search term applied to title or content */
  query?: string;
  /** Only include notes that have all of these tags if provided */
  tags?: string[];
  /** If true, pinned notes are shown first */
  sortPinnedFirst?: boolean;
}
