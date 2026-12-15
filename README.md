# SkillProof — Prove Your Skills. Back Them With Evidence.

> **EVIDENCE OS** — A Full-Stack Developer Skill Verification Platform.  
> Combines an Express.js backend with JSON-file persistence, Node.js core modules, and a React frontend to turn code projects, technical defense questions, and peer evaluations into an auditable picture of engineering capability.

---

## 🌟 Overview & Architecture

**SkillProof** is an evidence-based skill evaluation and verification platform. Rather than relying on self-proclaimed resume buzzwords or artificial leetcode puzzles that fail to assess real-world engineering competence, SkillProof structures developer assessment around:

1. **Concrete Project Evidence:** Direct GitHub repository sources, reproducible benchmarks, flamegraphs, chaos verification logs, and live interactive deployments.
2. **Standardized Six-Dimension Rubric:** Senior reviewers evaluate submissions across:
   - *Code Quality & Modularity* (0–5)
   - *Technical Understanding & Depth* (0–5)
   - *Problem-Solving & Architecture* (0–5)
   - *Project Functionality & Usability* (0–5)
   - *Evidence Quality & Reproducibility* (0–5)
   - *Communication & Explanation* (0–5)  
   *(Total score out of 30, with verified percentage calculation).*
3. **Interactive Technical Defense:** Reviewers pose technical challenge questions, and candidate answers are recorded directly into the report.
4. **Role-Based Access Control:** Strict permission barriers separating Candidate, Reviewer, Recruiter, and Admin capabilities.
5. **JSON-File Persistence (No Database Engine):** Strictly uses Node.js `fs/promises` with atomic writes and write-lock serialization to guarantee ACID-like consistency without MongoDB, MySQL, or SQLite.

---

## 🛠️ Technology Stack

### Backend Stack
- **Runtime:** Node.js (v18+ / v22+ ES Modules: `"type": "module"`)
- **HTTP Server Framework:** Express.js (`4.x`)
- **Core Node.js Modules:**
  - `node:http` — Server creation, lifecycle, and in-memory test streaming
  - `node:fs/promises` — Asynchronous file persistence and directory management
  - `node:path` — Safe file-path resolutions avoiding directory traversal
  - `node:url` — `fileURLToPath` and URL/query handling
  - `node:events` — `EventEmitter` publishing domain events (`PROJECT_SUBMITTED`, `CHANGES_REQUESTED`, `EVALUATION_PUBLISHED`, etc.)
  - `node:crypto` — `scryptSync` password hashing with 16-byte random salt, constant-time `timingSafeEqual` comparison, `randomBytes` tokens, and `randomUUID`
- **Configuration:** `dotenv` managing `.env` environment variables
- **Testing:** Node.js native test runner (`node:test`) and assertion library (`node:assert/strict`)

### Frontend Stack
- **Framework:** React 18
- **Build Tool & Proxy:** Vite 6 (proxies `/api` to `http://localhost:5050`)
- **Routing:** React Router v6 (`HashRouter`)
- **Styling:** Tailwind CSS with custom **Evidence OS** tokens (`tokens.css`, `index.css`)
- **Icons:** Lucide Icons & Custom SVG Primitives
- **State Management:** React Context API (`AuthDemoContext`, `AppDataContext`, `NotificationContext`, `ThemeContext`) with fallback local caching and real-time backend API synchronization.

---

## 🎓 ST1 Syllabus Coverage & Mapping Table

This project explicitly demonstrates every required concept from the ST1 syllabus using idiomatic, clean Node.js code.

| Syllabus Topic | Working Implementation File | Implementation Details & Functions | Explanation for Viva |
| :--- | :--- | :--- | :--- |
| **Node.js Fundamentals & HTTP Server** | [`backend/server.js`](file:///Users/raghavgarg/Downloads/SkillProofff/backend/server.js)<br>[`backend/app.js`](file:///Users/raghavgarg/Downloads/SkillProofff/backend/app.js) | `http.createServer(app)`<br>`server.listen(PORT)`<br>`SIGINT`/`SIGTERM` handlers | Express acts as the request handler passed directly to Node's core `http.createServer`. Handles graceful server shutdown. |
| **npm, package.json & npm Scripts** | [`package.json`](file:///Users/raghavgarg/Downloads/SkillProofff/package.json) | `"scripts"`: `start`, `server`, `seed`, `test`, `dev`, `build` | Defines project metadata, dependencies (`express`, `cors`, `dotenv`), and execution pipelines. |
| **File System (`fs/promises`)** | [`backend/services/jsonStore.js`](file:///Users/raghavgarg/Downloads/SkillProofff/backend/services/jsonStore.js) | `fs.readFile`, `fs.writeFile`, `fs.rename`, `fs.mkdir` | Implements asynchronous JSON storage. Uses atomic writes (write to `.tmp` then rename) and Promise locks to prevent file corruption. |
| **Path Module (`path`)** | [`backend/config/env.js`](file:///Users/raghavgarg/Downloads/SkillProofff/backend/config/env.js)<br>[`backend/services/jsonStore.js`](file:///Users/raghavgarg/Downloads/SkillProofff/backend/services/jsonStore.js) | `path.join`, `path.resolve`, `path.dirname` | Safe OS-independent resolution of data directories (`./backend/data/*.json`) preventing path traversal attacks. |
| **URL Module (`url`)** | [`backend/config/env.js`](file:///Users/raghavgarg/Downloads/SkillProofff/backend/config/env.js) | `url.fileURLToPath(import.meta.url)` | Resolves ES module file paths to absolute filesystem directories in modern `"type": "module"` Node.js environments. |
| **Events Module (`events`)** | [`backend/events/appEvents.js`](file:///Users/raghavgarg/Downloads/SkillProofff/backend/events/appEvents.js) | `class AppEvents extends EventEmitter`<br>`appEvents.emit(...)`<br>`appEvents.on(...)` | Decouples business logic from notifications and audit logging. Emits domain events when projects are submitted or evaluations published. |
| **Crypto Module (`crypto`)** | [`backend/utils/cryptoUtil.js`](file:///Users/raghavgarg/Downloads/SkillProofff/backend/utils/cryptoUtil.js) | `crypto.scryptSync`<br>`crypto.randomBytes(16)`<br>`crypto.timingSafeEqual`<br>`crypto.randomUUID` | Cryptographic password hashing (salt + scrypt), constant-time string comparison to prevent timing attacks, and secure token generation. |
| **REST APIs & HTTP Methods** | All routes in [`backend/routes/`](file:///Users/raghavgarg/Downloads/SkillProofff/backend/routes/) | `GET`, `POST`, `PUT`, `PATCH`, `DELETE`<br>Status: `200`, `201`, `400`, `401`, `403`, `404`, `409`, `500` | Full CRUD operations returning standard `{ success: true, data: ... }` or `{ success: false, error: ... }` JSON responses. |
| **Middleware & Authorization** | [`backend/middleware/authMiddleware.js`](file:///Users/raghavgarg/Downloads/SkillProofff/backend/middleware/authMiddleware.js)<br>[`backend/middleware/roleMiddleware.js`](file:///Users/raghavgarg/Downloads/SkillProofff/backend/middleware/roleMiddleware.js) | `authenticateToken`<br>`requireRole('Admin', ...)`<br>`validate(schema)` | Intercepts requests, validates authorization headers, verifies session expiry, and restricts role privileges on the server side. |
| **Error Handling & Security** | [`backend/middleware/errorMiddleware.js`](file:///Users/raghavgarg/Downloads/SkillProofff/backend/middleware/errorMiddleware.js)<br>[`backend/middleware/securityMiddleware.js`](file:///Users/raghavgarg/Downloads/SkillProofff/backend/middleware/securityMiddleware.js) | Centralized `errorHandler`<br>Security headers<br>In-memory rate limiter | Catches synchronous and asynchronous exceptions, strips stack traces in production, and prevents brute-force abuse. |
| **Automated Testing** | [`backend/tests/`](file:///Users/raghavgarg/Downloads/SkillProofff/backend/tests/) | `node --test`<br>`node:assert/strict` | 23 automated tests verifying authentication, project CRUD, role permissions, rubric calculations, and JSON file concurrency. |

---

## 👥 User Roles & Permissions

| Role | Default Demo Email | Password | Primary Capabilities |
| :--- | :--- | :--- | :--- |
| **Candidate** | `alex.morgan@demo.skillproof.dev` | `demo-password-123` | Create, edit, and delete draft projects; submit projects for verification; answer reviewer defense questions; view personal reports. |
| **Reviewer** | `jordan.lee@demo.skillproof.dev` | `demo-password-123` | Inspect submissions in review queue; evaluate against 6-point rubric (0–5); request revisions; publish verified demonstration reports; pose defense questions. |
| **Recruiter** | `taylor.brooks@demo.skillproof.dev` | `demo-password-123` | Browse candidate directory with search & filters; compare candidates side-by-side; inspect public evaluation reports. |
| **Admin** | `admin@demo.skillproof.dev` | `demo-password-123` | Moderate any project (flag/archive); manage user accounts & role assignments; inspect system-wide audit logs. |

---

## 🚀 How to Run the Application

### 1. Install Dependencies
```bash
npm install
```

### 2. Seed Demo Data
Populates `backend/data/*.json` with realistic demo candidates, projects, reviews, assessments, reports, and pre-hashed credentials:
```bash
npm run seed
```

### 3. Run Automated Tests
Executes the native Node.js test suite across all controllers, services, and persistence layers:
```bash
npm test
```

### 4. Start the Backend Server
Starts the Node.js / Express server on port `5050` (or `PORT` defined in `.env`):
```bash
npm run server
```
*Health Check:* Visit `http://localhost:5050/api/health`

### 5. Start the Frontend Application
Starts the Vite dev server with automated proxying to the backend:
```bash
npm run dev
```
Open your browser at `http://localhost:5173/`.

---

## 📡 REST API Reference

All endpoints return JSON responses. Protected routes require `Authorization: Bearer <token>`.

### Authentication (`/api/auth`)
- `POST /api/auth/register` — Register a new account (`name`, `email`, `password`, `role`). Self-registration as Admin is blocked.
- `POST /api/auth/login` — Login with email and password. Returns user object and 24-hour bearer token.
- `POST /api/auth/logout` — Invalidate current session token.
- `GET /api/auth/me` — Retrieve authenticated user profile and permissions.
- `PUT /api/auth/me` — Update current user profile fields.

### Projects (`/api/projects`)
- `GET /api/projects` — List projects (supports `?candidateId=`, `?status=`, `?search=`).
- `GET /api/projects/my` — List authenticated candidate's projects.
- `GET /api/projects/:id` — Get project details by ID.
- `POST /api/projects` — Create a new project (Candidate only).
- `PUT /api/projects/:id` — Update project (Candidate owner only).
- `DELETE /api/projects/:id` — Delete project (Candidate owner only; restricted if reviewed).
- `POST /api/projects/:id/submit` — Submit project for review. Emits `PROJECT_SUBMITTED` event.
- `PATCH /api/projects/:id/moderate` — Moderate project status (Admin only).

### Reviews & Rubrics (`/api/reviews`)
- `GET /api/reviews` — Get assigned review queue (Reviewer/Admin only).
- `GET /api/reviews/:id` — Get review item details.
- `PUT /api/reviews/:id/draft` — Save in-progress rubric scores (integers 0–5) and notes.
- `POST /api/reviews/:id/request-changes` — Request revisions from candidate. Emits `CHANGES_REQUESTED` event.
- `POST /api/reviews/:id/publish` — Publish final evaluation report. Calculates total score (out of 30) and percentage. Emits `EVALUATION_PUBLISHED` event.

### Assessments & Defense Q&A (`/api/assessments`)
- `GET /api/assessments` — List assessments (filter by `projectId` or `candidateId`).
- `GET /api/assessments/:id` — Get assessment questions and answers.
- `POST /api/assessments/:id/questions` — Add technical challenge question (Reviewer/Admin only).
- `POST /api/assessments/:id/answers` — Submit candidate defense answer (Candidate only).

### Demonstration Reports (`/api/reports`)
- `GET /api/reports` — List published reports with optional search and technology filters.
- `GET /api/reports/:id` — Get full public demonstration report.

### Candidates Directory (`/api/candidates`)
- `GET /api/candidates` — Search and filter candidate profiles (`?search=`, `?role=`, `?page=`, `?limit=`).
- `GET /api/candidates/:id` — View full public candidate profile and verified reports.

### Notifications & Audit Logs
- `GET /api/notifications` — List authenticated user's notifications.
- `PATCH /api/notifications/:id/read` — Mark notification as read.
- `POST /api/notifications/read-all` — Mark all notifications as read.
- `GET /api/admin/audit-logs` — View system event audit trail (Admin only).
- `GET /api/stats/dashboard` — Role-specific metrics calculated live from JSON collections.

---

## 🔒 Security & Concurrency Design

1. **Password Protection:** Utilizes Node.js `crypto.scryptSync` with a unique 16-byte cryptographically secure random salt per user. Passwords are never stored in plaintext. Password verification uses `crypto.timingSafeEqual` to eliminate timing side-channel attacks.
2. **Server-Side Authorization:** Roles cannot be spoofed by frontend clients; routes verify bearer session tokens and enforce strict role boundaries (`requireRole`).
3. **Resource Ownership:** Projects can only be edited or deleted by the candidate who created them.
4. **Data Concurrency & Atomic Writes:** `backend/services/jsonStore.js` wraps all collection operations in a Promise-based queue lock. Disk writes write first to a temporary file (`<collection>.tmp`) before atomically renaming (`fs.rename`) to `<collection>.json`. This eliminates partial or corrupted files during concurrent requests or power failures.
5. **Defensive Validation:** Request bodies are validated using reusable middleware schemas before reaching controllers, guaranteeing numeric ranges (e.g., rubric scores between 0 and 5).

---

## 🧪 Automated Test Verification

All tests run using the native Node.js test runner (`node --test`) without third-party test bloat:

```bash
$ npm test

▶ Authentication & Authorization Suite
  ✔ POST /api/auth/register - successfully registers candidate
  ✔ POST /api/auth/register - rejects duplicate email with 409
  ✔ POST /api/auth/register - rejects self-registration as Admin with 400
  ✔ POST /api/auth/login - succeeds with correct password
  ✔ POST /api/auth/login - fails with incorrect password with 401
  ✔ GET /api/auth/me - requires valid token
✔ Authentication & Authorization Suite (149ms)

▶ JSON File Persistence Suite
  ✔ Creates collection file automatically and writes/reads items
  ✔ Finds by ID and updates item
  ✔ Deletes item and persists update
✔ JSON File Persistence Suite (31ms)

▶ Project Management & Ownership Suite
  ✔ POST /api/projects - creates a project for candidate
  ✔ POST /api/projects - rejects invalid project without description
  ✔ POST /api/projects/:id/submit - transitions draft to Submitted status
  ✔ DELETE /api/projects/:id - forbids non-owner from deleting
  ✔ PATCH /api/projects/:id/moderate - allows admin to update status
✔ Project Management & Ownership Suite (32ms)

▶ Review & Rubric Evaluation Suite
  ✔ GET /api/reviews - returns review queue for reviewer
  ✔ GET /api/reviews - candidate is forbidden from accessing queue
  ✔ PUT /api/reviews/:id/draft - validates rubric scores are integers between 0 and 5
  ✔ PUT /api/reviews/:id/draft - successfully saves draft with valid rubric
  ✔ POST /api/reviews/:id/publish - creates verified evaluation report
✔ Review & Rubric Evaluation Suite (33ms)

ℹ tests 23
ℹ pass 23
ℹ fail 0
```
