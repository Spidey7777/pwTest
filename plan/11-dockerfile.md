# Step 11 — Dockerfile

## Goal
A small, reliable Docker image that builds the Vite app and serves the static `dist/` over port 8080 for Cloud Run.

## Approach
Multi-stage:
1. `node:20-alpine` builder → `npm ci` → `npm run build`.
2. `node:20-alpine` runner → install only `serve` globally → copy `dist/` from builder → `CMD ["serve", "-s", "dist", "-l", "8080"]`.

Vite needs build-time env vars. We accept `VITE_FIREBASE_*` and `VITE_GEMINI_API_KEY` as build args so Cloud Run substitution at build time works:

```dockerfile
ARG VITE_FIREBASE_API_KEY
ARG VITE_FIREBASE_AUTH_DOMAIN
ARG VITE_FIREBASE_PROJECT_ID
ARG VITE_FIREBASE_APP_ID
ARG VITE_GEMINI_API_KEY
ENV VITE_FIREBASE_API_KEY=$VITE_FIREBASE_API_KEY ...
```

Add `.dockerignore` covering `node_modules`, `.env`, `dist`, `.git`.

## Done when
- `docker build .` produces an image (locally or via Cloud Build).
- Image listens on `:8080`.
