# ITU Pulse LMS — CS150 Lab 14 (Fall 2026)

A student-developed Learning Management System for the Information Technology University (ITU) community, built with HTML, CSS, JavaScript, Firebase Authentication, and Cloud Firestore.

> **Disclaimer:** Student-developed project for CS150 (ICT & AI). Not an official ITU system.

## Project Structure

```text
itu-lms/
├── index.html             # Main app shell (Dashboard, Courses, Course Details, Assignments)
├── login.html             # Registration and login page
├── css/
│   └── styles.css         # Responsive layout and ITU-themed styling
├── js/
│   ├── firebase-config.js # Firebase initialization & shared helpers
│   ├── auth.js            # Person A: Registration, login, logout, auth guard
│   ├── app.js             # Dashboard overview, navigation, event wiring
│   ├── courses.js         # Person B: Course listing, creation, course details
│   └── assignments.js     # Person B: Assignment creation & completion tracking
├── firestore.rules        # Firestore security rules (paste into Firebase Console)
└── README.md
```

## 2-Person Group Split
- **Person A:** GitHub repo & Firebase setup, `firebase-config.js`, `auth.js`, `login.html`, `css/styles.css`, and GitHub Pages deployment.
- **Person B:** `courses.js`, `assignments.js`, `app.js`, 10-step testing with two test accounts, and submission screenshots.

## Setup Instructions
1. Go to [Firebase Console](https://console.firebase.google.com) and create a new project.
2. Enable **Authentication → Email/Password**.
3. Create a **Cloud Firestore** database and paste the rules from `firestore.rules` into **Firestore → Rules**.
4. Register a **Web App** in Firebase Project Settings and paste your config object into `js/firebase-config.js`.
5. Run locally using a static server (e.g. VS Code Live Server or `python -m http.server 8000`) — ES modules require `http://` rather than `file://`.

## Suggested Git Commit Milestones (Min 5 Required)
1. `Initial project structure and responsive UI shell`
2. `Add Firebase configuration and Firestore security rules`
3. `Implement user registration, login, and logout`
4. `Implement course management and course details view`
5. `Implement assignment creation and completion tracking`
6. `Complete Task 4 testing and responsive polish`

## GitHub Pages Deployment
1. Push your `main` branch to GitHub.
2. Open **Repository → Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch** → `main` → `/ (root)` and click **Save**.
4. Test login, courses, assignments, and refresh persistence on the live URL.
