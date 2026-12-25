# ITU Pulse LMS — CS150 Lab 14 (Fall 2026)

A student-developed Learning Management System for the Information Technology University (ITU) community, built with HTML, CSS, JavaScript, Firebase Authentication, and Cloud Firestore.

> **Disclaimer:** Student-developed project for CS150 (ICT & AI). Not an official ITU system.

## Project Structure

```text
itu-lms/
├── index.html             # Main app shell (Dashboard, Courses, Course Details, Assignments)
├── login.html             # Registration and login page
├── itu.png                # ITU logo displayed in sidebar and login page
├── schwarzwald.jpg        # Subtle misty Black Forest background image
├── css/
│   └── styles.css         # Responsive layout and coniferous green theme
├── js/
│   ├── firebase-config.js # Firebase initialization & shared helpers
│   ├── auth.js            # Registration, login, logout, auth guard & role check
│   ├── app.js             # Dashboard overview, navigation, role-based UI wiring
│   ├── courses.js         # Course listing, creation, course details
│   └── assignments.js     # Assignment creation & completion tracking
├── firestore.rules        # Secure admin/student Firestore rules
├── GROUP_TASKS.md         # 3-person task split and submission checklist
├── START_HERE.md          # Plain-English onboarding guide
├── AI_USAGE_SUMMARY.md    # Brief summary of how AI was used
└── README.md
```

## 3-Person Group Split
- **Muhammad Haris:** Firebase setup, Auth + Admin/Student roles (`js/auth.js`, `firestore.rules`), Dashboard (`js/app.js`), Firestore & 2-account testing, GitHub Pages deploy, Login/Dashboard screenshots, and AI Usage Summary.
- **Hamid Awais:** Courses & Course Details (`js/courses.js`), Assignments (`js/assignments.js`), refresh persistence checks, Courses/Assignments screenshots, and GitHub commits.
- **Muhammad Omer:** Gamification & bonus features (`js/gamification.js` — XP/points, progress bar, badges) and gamification screenshot.

## Setup Instructions
1. In [Firebase Console](https://console.firebase.google.com), create a project (`ligma-lms`).
2. Enable **Authentication → Email/Password**.
3. Create a **Cloud Firestore** database and paste [firestore.rules](firestore.rules) into **Firestore → Rules**, then click **Publish**.
4. Register a **Web App** and paste your config into `js/firebase-config.js` (already configured).
5. **Admin Role:** All new signups default to `role: "student"`. To promote an admin, open **Firestore → Data → `users` → `{uid}`** and set `role` (string) to `admin`.
6. Run locally using VS Code **Live Server** or:
   ```powershell
   python -m http.server 8000
   ```
   then open `http://localhost:8000/login.html`.

## GitHub Pages Deployment
1. Push your latest `main` branch to GitHub.
2. Open **Repository → Settings → Pages**.
3. Select **Deploy from a branch** → `main` → `/ (root)` and click **Save**.
4. Verify login, courses, assignments, and refresh persistence on the live URL.
