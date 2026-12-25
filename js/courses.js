import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { db, escapeHtml, isFirebaseConfigured } from "./firebase-config.js";

export async function fetchCourses() {
  if (!isFirebaseConfigured || !db) return [];
  const q = query(collection(db, "courses"), orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
}

export async function createCourse({ code, name, instructor, description, createdBy }) {
  if (!isFirebaseConfigured || !db) {
    throw new Error("Firebase is not configured.");
  }
  return addDoc(collection(db, "courses"), {
    code,
    name,
    instructor,
    description,
    createdBy,
    createdAt: serverTimestamp()
  });
}

export async function updateCourse(courseId, { code, name, instructor, description }) {
  if (!isFirebaseConfigured || !db) {
    throw new Error("Firebase is not configured.");
  }
  return updateDoc(doc(db, "courses", courseId), {
    code,
    name,
    instructor,
    description
  });
}

export async function deleteCourse(courseId) {
  if (!isFirebaseConfigured || !db) {
    throw new Error("Firebase is not configured.");
  }
  return deleteDoc(doc(db, "courses", courseId));
}

export function renderCourseList(container, courses, onOpenCourse, isAdmin = false, onEditCourse = null, onDeleteCourse = null) {
  if (!courses.length) {
    container.innerHTML = isAdmin
      ? `<p class="subtitle">No courses yet. Click "+ Add Course" to create one.</p>`
      : `<p class="subtitle">No courses available yet.</p>`;
    return;
  }

  container.innerHTML = courses
    .map(
      (course) => `
      <article class="course-card">
        <span class="course-code">${escapeHtml(course.code)}</span>
        <h3>${escapeHtml(course.name)}</h3>
        <p class="course-meta">Instructor: ${escapeHtml(course.instructor)}</p>
        <p>${escapeHtml(course.description)}</p>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:auto;">
          <button class="btn btn-outline open-course-btn" data-id="${escapeHtml(course.id)}">
            View Course Details
          </button>
          ${
            isAdmin
              ? `<button class="btn btn-outline edit-course-btn" data-id="${escapeHtml(course.id)}">Edit</button>
                 <button class="btn btn-outline delete-course-btn" data-id="${escapeHtml(course.id)}" style="color:#b91c1c;border-color:#fecaca;">Delete</button>`
              : ""
          }
        </div>
      </article>
    `
    )
    .join("");

  container.querySelectorAll(".open-course-btn").forEach((btn) => {
    btn.addEventListener("click", () => onOpenCourse(btn.dataset.id));
  });
  container.querySelectorAll(".edit-course-btn").forEach((btn) => {
    btn.addEventListener("click", () => onEditCourse?.(btn.dataset.id));
  });
  container.querySelectorAll(".delete-course-btn").forEach((btn) => {
    btn.addEventListener("click", () => onDeleteCourse?.(btn.dataset.id));
  });
}

export function renderCourseDetails(headerEl, assignmentsEl, course, assignments, completedIds, onToggleComplete) {
  headerEl.innerHTML = `
    <span class="course-code">${escapeHtml(course.code)}</span>
    <h2 style="margin-top:0.5rem;">${escapeHtml(course.name)}</h2>
    <p class="course-meta" style="margin:0.35rem 0 0.75rem;">
      Instructor: ${escapeHtml(course.instructor)}
    </p>
    <p>${escapeHtml(course.description)}</p>
  `;

  if (!assignments.length) {
    assignmentsEl.innerHTML = `<p class="subtitle">No assignments posted for this course yet.</p>`;
    return;
  }

  assignmentsEl.innerHTML = assignments
    .map((item) => {
      const done = completedIds.has(item.id);
      return `
        <div class="list-item">
          <div>
            <strong>${escapeHtml(item.title)}</strong>
            <p class="course-meta">Due: ${escapeHtml(item.deadline)}</p>
            <p>${escapeHtml(item.description)}</p>
          </div>
          <div>
            ${done ? `<span class="badge-done">Completed</span>` : ""}
            <button class="btn btn-outline toggle-complete-btn" data-id="${escapeHtml(item.id)}">
              ${done ? "Mark Incomplete" : "Mark Completed"}
            </button>
          </div>
        </div>
      `;
    })
    .join("");

  assignmentsEl.querySelectorAll(".toggle-complete-btn").forEach((btn) => {
    btn.addEventListener("click", () => onToggleComplete(btn.dataset.id));
  });
}
