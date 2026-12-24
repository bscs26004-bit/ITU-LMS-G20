# Hey Hamid — Start Here! 👋

This folder has the starter website for our **CS150 Lab 14 (ITU LMS)** project. Everything is already wired up so we don't have to build it from scratch before finals.

## What's Inside (Plain English)
- **`login.html`** — The Sign In / Create Account page.
- **`index.html`** — The main website (Dashboard, Courses, Course Details, Assignments).
- **`css/styles.css`** — All the colors, layout, and mobile design.
- **`js/firebase-config.js`** — Connects the website to our online Firebase database (already filled in!).
- **`js/auth.js`** — Handles signing up, logging in, and logging out.
- **`js/app.js`** — Runs the Dashboard and switches between pages.
- **`js/courses.js`** — Handles viewing courses, adding new courses, and opening a course's details page. *(Your main file)*
- **`js/assignments.js`** — Handles creating assignments and marking them as done. *(Your main file)*
- **`GROUP_TASKS.md`** — Our short checklist of who does what.

## How to Run & Preview It on Your Laptop
> **Important:** Don't double-click `login.html` directly from File Explorer—the database connection won't load that way. Use one of these two easy methods:

**Option 1: VS Code (Easiest)**
1. Open VS Code → **File → Open Folder** → pick this `itu-lms` folder.
2. Install the **Live Server** extension (if you don't have it).
3. Right-click `login.html` → click **Open with Live Server**.

**Option 2: Terminal / PowerShell**
1. Open PowerShell inside this folder and run:
   ```powershell
   python -m http.server 8000
   ```
2. Open your browser and go to: `http://localhost:8000/login.html`

## Your Part (50/50 Split)
1. **Check & polish your two files** (`js/courses.js` and `js/assignments.js`) — make sure adding courses, opening course details, adding assignments, and marking them completed all look and work great.
2. **Test everything with 2 fake accounts** — create Account 1, add a course & assignment, mark it done, refresh the page (to prove it's saved online), then log in with Account 2 to make sure it sees the shared course.
3. **Grab screenshots for submission**:
   - A screenshot of the **Firestore database** in Firebase Console showing our saved data.
   - Screenshots of the **Courses**, **Course Details**, and **Assignments** pages working.

*(Haris is handling the Firebase setup, Login/Dashboard, GitHub Pages website link, and the AI summary.)*
