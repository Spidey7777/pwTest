# PromptWars: Team Collaboration Tool — Battle Plan

> **Google for Developers × H2S | Build with AI**
> Challenge: Design a platform that improves team coordination and communication. The system should simplify workflows and improve visibility of tasks.

---

## Scoring Criteria (Maximize These)

The evaluator is an **AI** that auto-scores on:

| Criterion | What to Do |
|---|---|
| **Code Quality** | Clean TypeScript, proper component structure, no dead code |
| **Security** | Firebase Auth, Firestore security rules, no hardcoded secrets |
| **Efficiency** | Real-time Firestore listeners (no polling), lazy loading |
| **Testing** | At least 3–5 Jest unit tests |
| **Accessibility** | Semantic HTML, aria-labels, keyboard navigation |
| **Problem Alignment** | Kanban = workflows + task visibility ✅ |
| **Google Services Usage** | More Google services = more points (see stack below) |

### Google Services to Use (4 = strong score)
1. **Firebase Firestore** — real-time task sync
2. **Firebase Auth** — Google Sign-In
3. **Gemini API** — AI task intelligence
4. **Cloud Run** — deployment

---

## Submission Rules (Critical)

- Max **3 submission attempts** — don't waste them
- Repo size **< 10 MB** — no `node_modules` committed
- GitHub repo must be **public**
- **Single branch only** (main) — no feature branches
- Submit: **GitHub repo link** + **Cloud Run URL** on Hack2skill portal
- Built and submitted via **Google Antigravity** IDE

---

## Round 1: Warm-Up (YOU HAVE ~30 MINS LEFT)

> **Goal: Just get through the submission pipeline. Scores don't count.**

### What to Build (Minimal)
- Simple React app with hardcoded state (no Firebase yet)
- Basic Kanban board: 3 columns (To Do / In Progress / Done)
- Add task button with a simple form
- Dockerfile to deploy on Cloud Run

### 30-Minute Sprint

```
0–5 min   → Create public GitHub repo → Clone in Antigravity
5–15 min  → Scaffold React app, build basic Kanban UI
15–20 min → Add Dockerfile
20–25 min → Push to GitHub
            → Run: gcloud run deploy team-collab --source . --region us-central1 --allow-unauthenticated
25–30 min → Submit GitHub link + Cloud Run URL on portal
```

### DO NOT waste time on (warm-up):
- Firebase integration
- Gemini API
- Tests
- Accessibility
- Polish

### Minimal Dockerfile
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
RUN npm install -g serve
EXPOSE 8080
CMD ["serve", "-s", "build", "-l", "8080"]
```

> ⚠️ Cloud Run expects **port 8080** — critical!

---

## Round 2: Main Challenge (~3 Hours)

> **Goal: Max score on all criteria. This is where you win.**

### Tech Stack
- **Frontend:** React + TypeScript (Vite)
- **Styling:** Tailwind CSS
- **Real-time DB:** Firebase Firestore
- **Auth:** Firebase Auth (Google Sign-In)
- **AI:** Gemini API (`gemini-2.0-flash`)
- **Deploy:** Cloud Run (via Docker)

### Full Feature List

#### Core (Hour 1)
- [ ] Kanban board with 3 columns (To Do / In Progress / Done)
- [ ] Drag-and-drop tasks between columns (`@hello-pangea/dnd`)
- [ ] Add / Edit / Delete tasks
- [ ] Assign tasks to team members
- [ ] Priority indicator (High / Medium / Low)
- [ ] Firebase Firestore real-time sync
- [ ] Google Sign-In (Firebase Auth)

#### AI + Google Services (Hour 2)
- [ ] **Gemini API** — "Summarize team workload" button
  - Prompt: *"Here are my team's tasks: [list]. Summarize the workload, flag blockers, and suggest priorities."*
- [ ] **Gemini API** — Smart task description generator
- [ ] Firestore security rules (only authenticated users can read/write)
- [ ] Loading states and error handling throughout

#### Polish + Score Optimization (Hour 3)
- [ ] 3–5 Jest unit tests (task CRUD, column logic)
- [ ] Semantic HTML (`<main>`, `<section>`, `<header>`, `<button>`)
- [ ] `aria-label` on all interactive elements
- [ ] Keyboard navigation support
- [ ] `.env` file for secrets (never committed)
- [ ] Clean up dead code
- [ ] Update Dockerfile → redeploy to Cloud Run
- [ ] Verify: single branch, repo < 10 MB, repo is public
- [ ] Final submission on portal

### Hour-by-Hour Breakdown

**Hour 1 (Core)**
```
0–20 min  → React + TypeScript scaffold, Tailwind setup, Kanban UI
20–40 min → Firebase Firestore integration, real-time listeners
40–60 min → Google Sign-In, protected routes, task CRUD
```

**Hour 2 (AI + Google Services)**
```
0–20 min  → Gemini API: workload summarizer
20–40 min → Gemini API: smart task suggestions
40–60 min → Error handling, loading states, Firestore security rules
```

**Hour 3 (Polish + Deploy)**
```
0–20 min  → Jest tests (3–5), accessibility fixes, aria-labels
20–35 min → Code cleanup, remove dead code, .gitignore check
35–50 min → Dockerfile update → gcloud run deploy
50–60 min → Final GitHub push → Submit on portal (use attempt wisely!)
```

---

## Project Structure

```
team-collab/
├── src/
│   ├── components/
│   │   ├── Board.tsx          # Kanban board
│   │   ├── Column.tsx         # Individual column
│   │   ├── TaskCard.tsx       # Task card
│   │   ├── AddTaskModal.tsx   # Add/edit task form
│   │   └── AIPanel.tsx        # Gemini AI panel
│   ├── hooks/
│   │   ├── useTasks.ts        # Firestore real-time hook
│   │   └── useAuth.ts         # Firebase auth hook
│   ├── lib/
│   │   ├── firebase.ts        # Firebase init
│   │   └── gemini.ts          # Gemini API calls
│   ├── types/
│   │   └── index.ts           # Task, User, Column types
│   └── App.tsx
├── tests/
│   └── tasks.test.ts
├── Dockerfile
├── .env                       # ← NEVER commit this
├── .gitignore
└── README.md
```

---

## Environment Variables (.env — never commit!)

```env
VITE_FIREBASE_API_KEY=your_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_GEMINI_API_KEY=your_gemini_key
```

---

## .gitignore (Critical — keeps repo under 10 MB)

```
node_modules/
.env
.firebase/
dist/
build/
.DS_Store
```

---

## Gemini API Integration (Key Differentiator)

```typescript
// src/lib/gemini.ts
const summarizeWorkload = async (tasks: Task[]) => {
  const taskList = tasks.map(t =>
    `[${t.status}] ${t.title} — assigned to ${t.assignee}, priority: ${t.priority}`
  ).join('\n');

  const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=' + import.meta.env.VITE_GEMINI_API_KEY, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{
        parts: [{
          text: `Here are the team's current tasks:\n${taskList}\n\nSummarize the workload, identify any blockers or overloaded members, and suggest priorities.`
        }]
      }]
    })
  });

  const data = await response.json();
  return data.candidates[0].content.parts[0].text;
};
```

---

## Cloud Run Deploy Command

```bash
# Make sure you're logged in
gcloud auth login
gcloud config set project YOUR_PROJECT_ID

# Deploy (run from project root)
gcloud run deploy team-collab \
  --source . \
  --region us-central1 \
  --allow-unauthenticated \
  --port 8080
```

---

## Pre-Submission Checklist

- [ ] Repo is **public** on GitHub
- [ ] Only **one branch** (main)
- [ ] `node_modules` not committed (check repo size < 10 MB)
- [ ] `.env` not committed
- [ ] Cloud Run URL is live and accessible
- [ ] App loads without errors
- [ ] Google Sign-In works
- [ ] Firestore syncs in real time
- [ ] Gemini AI button returns a response
- [ ] At least 3 tests pass
- [ ] Submit on Hack2skill portal (max 3 attempts — use carefully!)
