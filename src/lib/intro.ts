/**
 * Tiny signal shared by the intro loader, hero timeline and 3D scene so they
 * start in sync. Module-level state: the intro plays once per page load and
 * is not replayed on client-side navigation.
 */

type Listener = () => void;

let done = false;
const listeners = new Set<Listener>();

export function isIntroComplete(): boolean {
  return done;
}

export function markIntroComplete(): void {
  if (done) return;
  done = true;
  listeners.forEach((fn) => fn());
  listeners.clear();
}

/** Runs `fn` when the intro completes (immediately if it already has). */
export function onIntroComplete(fn: Listener): () => void {
  if (done) {
    fn();
    return () => {};
  }
  listeners.add(fn);
  return () => listeners.delete(fn);
}
