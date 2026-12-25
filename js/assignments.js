import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { db, escapeHtml, isFirebaseConfigured } from "./firebase-config.js";

export async function fetchAssignments() {
  if (!isFirebaseConfigured || !db) return [];
  const q = query(collection(db, "assignments"), orderBy("deadline", "asc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
}

export async function createAssignment({ courseId, courseCode, title, deadline, description, createdBy }) {
  if (!isFirebaseConfigured || !db) {
    throw new Error("Firebase is not configured.");
  }
  return addDoc(collection(db, "assignments"), {
    courseId,
    courseCode,
    title,
    deadline,
    description,
    createdBy,
    createdAt: serverTimestamp()
  });
}

export async function fetchCompletedAssignmentIds(uid) {
  if (!isFirebaseConfigured || !db || !uid) return new Set();
  const snapshot = await getDocs(collection(db, "users", uid, "completions"));
  return new Set(snapshot.docs.map((d) => d.id));
}

export async function toggleAssignmentCompletion(uid, assignmentId, isCurrentlyCompleted) {
  if (!isFirebaseConfigured || !db || !uid) return;
  const ref = doc(db, "users", uid, "completions", assignmentId);
  if (isCurrentlyCompleted) {
    await deleteDoc(ref);
  } else {
    await setDoc(ref, { completedAt: serverTimestamp() });
  }
}

export function renderAssignmentsList(container, assignments, completedIds, onToggleComplete, isAdmin = false) {
  if (!assignments.length) {
    container.innerHTML = isAdmin
      ? `<p class="subtitle">No assignments yet. Click "+ New Assignment" to create one.</p>`
      : `<p class="subtitle">No assignments posted yet.</p>`;
    return;
  }

  container.innerHTML = assignments
    .map((item) => {
      const done = completedIds.has(item.id);
      return `
        <div class="list-item">
          <div>
            <span class="course-code">${escapeHtml(item.courseCode || "COURSE")}</span>
            <strong style="margin-left:0.4rem;">${escapeHtml(item.title)}</strong>
            <p class="course-meta">Deadline: ${escapeHtml(item.deadline)}</p>
            <p>${escapeHtml(item.description)}</p>
          </div>
          <div style="display:flex;align-items:center;gap:0.5rem;">
            ${done ? `<span class="badge-done">Completed</span>` : ""}
            <button class="btn btn-outline toggle-complete-btn" data-id="${escapeHtml(item.id)}">
              ${done ? "Undo" : "Mark Completed"}
            </button>
          </div>
        </div>
      `;
    })
    .join("");

  container.querySelectorAll(".toggle-complete-btn").forEach((btn) => {
    btn.addEventListener("click", () => onToggleComplete(btn.dataset.id));
  });
}
