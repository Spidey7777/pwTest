# Step 10 — Firestore Security Rules

## Goal
A `firestore.rules` file enforcing authenticated read/write on `tasks/*`. Committed at repo root for transparency; user can paste into Firebase console.

## Content
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /tasks/{taskId} {
      allow read, create: if request.auth != null;
      allow update, delete: if request.auth != null;
    }
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

## Done when
- File present at repo root.
- README mentions pasting into Firebase console.
