# AI Usage Summary — ITU Pulse LMS (CS150 Lab 14)

We used AI (Antigravity / Gemini) as a development assistant to plan, scaffold, and organize our **ITU Pulse LMS** web application while keeping the codebase modular for our 2-person team:

1. **Project Structure & Responsive UI:** AI helped generate the initial HTML (`index.html`, `login.html`) and responsive CSS (`css/styles.css`) for the sidebar navigation, dashboard overview, course cards, course details view, and assignment list so the site works on both desktop and mobile screens.
2. **Firebase Authentication & Firestore Integration:** AI assisted in wiring up the Firebase v10 modular SDK (`js/firebase-config.js`, `js/auth.js`) for email/password registration, login, and logout, as well as reading and writing courses, assignments, and per-user completion statuses in Cloud Firestore (`js/courses.js`, `js/assignments.js`, `js/app.js`).
3. **Security & Team Workflow:** AI helped draft our Firestore Security Rules (`firestore.rules`) so only authenticated users can access data and users can only modify their own profiles, completion records, and created items. It also helped us divide tasks evenly between both group members (`GROUP_TASKS.md`) and plan incremental Git commits.

All generated code was reviewed, connected to our own Firebase project (`ligma-lms`), and tested by our group using test accounts and live browser previews.
