/**
 * In-memory story session store.
 *
 * When the Create wizard generates a story (including base64 images), it stores
 * the full story object here before doing a client-side router.push(). Because
 * Next.js App Router uses client-side navigation (no full page reload), this
 * module-level Map persists across route changes within the same browser tab.
 *
 * The reader checks this store first so images are available immediately.
 * A text-only copy is also written to sessionStorage as a refresh fallback.
 */

import type { Story } from "@/lib/mock-data/stories";

const store = new Map<string, Story>();

export function putSessionStory(story: Story): void {
  store.set(story.id, story);
}

export function getSessionStory(id: string): Story | undefined {
  return store.get(id);
}

export function clearSessionStory(id: string): void {
  store.delete(id);
}
