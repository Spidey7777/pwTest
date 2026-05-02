# Team Collab

Real-time Kanban board with Google Sign-In and AI workload summaries.

## Stack
- React + TypeScript (Vite)
- Tailwind CSS
- Firebase Firestore (real-time sync)
- Firebase Auth (Google Sign-In)
- Gemini 2.0 Flash
- Cloud Run (Docker)

## Run locally

```bash
cp .env.example .env       # fill in your Firebase + Gemini keys
npm install
npm run dev                # Vite dev server on :5173
```

## Tests

```bash
npm run test:run
```

## Build & deploy to Cloud Run

```bash
gcloud auth login
gcloud config set project YOUR_PROJECT_ID

gcloud run deploy team-collab \
  --source . \
  --region us-central1 \
  --allow-unauthenticated \
  --port 8080 \
  --set-build-env-vars VITE_FIREBASE_API_KEY=$VITE_FIREBASE_API_KEY,VITE_FIREBASE_AUTH_DOMAIN=$VITE_FIREBASE_AUTH_DOMAIN,VITE_FIREBASE_PROJECT_ID=$VITE_FIREBASE_PROJECT_ID,VITE_FIREBASE_APP_ID=$VITE_FIREBASE_APP_ID,VITE_GEMINI_API_KEY=$VITE_GEMINI_API_KEY
```

The Vite env vars are baked at build time, so they must be passed as Cloud Build args.

## Firestore security rules

Paste the contents of [`firestore.rules`](./firestore.rules) into the Firebase console → Firestore Database → Rules.

## Project layout

```
src/
  components/   Board, Column, TaskCard, AddTaskModal, AIPanel
  hooks/        useAuth, useTasks (real-time Firestore listener)
  lib/          firebase, gemini, taskUtils
  types/        shared types and constants
  __tests__/    Vitest unit tests
plan/           Step-by-step build plan
```
