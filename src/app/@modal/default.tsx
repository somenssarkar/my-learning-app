// default.tsx — returned when no interception is active.
// Without this file, navigating to /dashboard or other routes would crash
// because Next.js would not know what to render in the @modal slot.
// Returning null means: no modal shown by default.

export default function DefaultModal() {
  return null;
}
