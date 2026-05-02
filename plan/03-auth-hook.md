# Step 3 — Auth Hook

## Goal
A `useAuth` hook exposing `{ user, loading, signIn, signOut }` backed by Firebase Auth + Google provider.

## File: `src/hooks/useAuth.ts`

- `useState` for `user: User | null`, `loading: boolean`.
- `useEffect` subscribing via `onAuthStateChanged` on mount; clean up on unmount.
- Map Firebase user → app `User` type (uid, displayName, email, photoURL).
- `signIn`: `signInWithPopup(auth, googleProvider)`.
- `signOut`: wrap `firebaseSignOut(auth)`.
- Catch and surface errors via console + return `{ error }` field.
- Guard against null `auth` (when env missing): hook returns `{ user: null, loading: false, signIn: throws, signOut: noop }`.

## Done when
- TypeScript compiles.
- Hook returns stable object shape.
