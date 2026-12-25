import { getUserRole, logoutUser, watchAuth } from "./auth.js";
import {
  createAssignment,
  fetchAssignments,
  fetchCompletedAssignmentIds,
  renderAssignmentsList,
  toggleAssignmentCompletion
} from "./assignments.js";
import {
  createCourse,
  deleteCourse,
  fetchCourses,
  renderCourseDetails,
  renderCourseList,
  updateCourse
} from "./courses.js";
import { escapeHtml, isFirebaseConfigured } from "./firebase-config.js";

const state = {
  user: null,
  role: "student",
  courses: [],
  assignments: [],
  completedIds: new Set(),
  selectedCourseId: null,
  editingCourseId: null
};

function applyRoleUI() {
  const isAdmin = state.role === "admin";
  document.getElementById("toggle-add-course")?.classList.toggle("hidden", !isAdmin);
  document.getElementById("toggle-add-assignment")?.classList.toggle("hidden", !isAdmin);
  if (!isAdmin) {
    addCourseForm?.classList.add("hidden");
    addAssignmentForm?.classList.add("hidden");
  }
}

const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menu-toggle");
const configWarning = document.getElementById("config-warning");

function showSection(sectionId) {
  document.querySelectorAll(".page-section").forEach((sec) => {
    sec.classList.toggle("active", sec.id === `section-${sectionId}`);
  });
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.section === sectionId);
  });
  sidebar?.classList.remove("open");
}

menuToggle?.addEventListener("click", () => {
  sidebar?.classList.toggle("open");
});

document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => showSection(btn.dataset.section));
});

document.querySelectorAll("[data-nav]").forEach((btn) => {
  btn.addEventListener("click", () => showSection(btn.dataset.nav));
});

document.getElementById("logout-btn")?.addEventListener("click", logoutUser);
document.getElementById("back-to-courses")?.addEventListener("click", () => showSection("courses"));

// Course form toggle
const addCourseForm = document.getElementById("add-course-form");
function resetCourseForm() {
  state.editingCourseId = null;
  addCourseForm.reset();
  addCourseForm.querySelector("h3").textContent = "Add New Course";
  addCourseForm.querySelector("button[type='submit']").textContent = "Save Course";
  addCourseForm.classList.add("hidden");
}

document.getElementById("toggle-add-course")?.addEventListener("click", () => {
  if (state.editingCourseId) resetCourseForm();
  addCourseForm.classList.toggle("hidden");
});
document.getElementById("cancel-add-course")?.addEventListener("click", resetCourseForm);

// Assignment form toggle
const addAssignmentForm = document.getElementById("add-assignment-form");
document.getElementById("toggle-add-assignment")?.addEventListener("click", () => {
  addAssignmentForm.classList.toggle("hidden");
});
document.getElementById("cancel-add-assignment")?.addEventListener("click", () => {
  addAssignmentForm.classList.add("hidden");
});

async function refreshData() {
  const [courses, assignments, completedIds] = await Promise.all([
    fetchCourses(),
    fetchAssignments(),
    fetchCompletedAssignmentIds(state.user?.uid)
  ]);
  state.courses = courses;
  state.assignments = assignments;
  state.completedIds = completedIds;
  renderAll();
}

function renderDashboard() {
  document.getElementById("stat-courses").textContent = state.courses.length;
  document.getElementById("stat-assignments").textContent = state.assignments.length;
  document.getElementById("stat-completed").textContent = state.completedIds.size;

  const dashCourses = document.getElementById("dashboard-courses");
  const recentCourses = state.courses.slice(0, 4);
  dashCourses.innerHTML = recentCourses.length
    ? recentCourses
        .map(
          (c) => `
          <div class="list-item">
            <div>
              <span class="course-code">${escapeHtml(c.code)}</span>
              <strong style="margin-left:0.4rem;">${escapeHtml(c.name)}</strong>
              <p class="course-meta">${escapeHtml(c.instructor)}</p>
            </div>
            <button class="link-btn dash-open-course" data-id="${escapeHtml(c.id)}">Open</button>
          </div>`
        )
        .join("")
    : `<p class="subtitle">No courses added yet.</p>`;

  dashCourses.querySelectorAll(".dash-open-course").forEach((btn) => {
    btn.addEventListener("click", () => openCourseDetails(btn.dataset.id));
  });

  const dashAssignments = document.getElementById("dashboard-assignments");
  const upcoming = state.assignments.slice(0, 4);
  dashAssignments.innerHTML = upcoming.length
    ? upcoming
        .map((a) => {
          const done = state.completedIds.has(a.id);
          return `
            <div class="list-item">
              <div>
                <strong>${escapeHtml(a.title)}</strong>
                <p class="course-meta">${escapeHtml(a.courseCode || "")} • Due ${escapeHtml(a.deadline)}</p>
              </div>
              ${done ? `<span class="badge-done">Done</span>` : `<span class="course-meta">Pending</span>`}
            </div>`;
        })
        .join("")
    : `<p class="subtitle">No upcoming assignments.</p>`;
}

function populateCourseDropdown() {
  const select = document.getElementById("assignment-course");
  if (!select) return;
  select.innerHTML = state.courses.length
    ? state.courses
        .map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.code)} — ${escapeHtml(c.name)}</option>`)
        .join("")
    : `<option value="" disabled selected>Add a course first</option>`;
}

function openCourseDetails(courseId) {
  const course = state.courses.find((c) => c.id === courseId);
  if (!course) return;
  state.selectedCourseId = courseId;

  const courseAssignments = state.assignments.filter((a) => a.courseId === courseId);
  renderCourseDetails(
    document.getElementById("course-details-header"),
    document.getElementById("course-details-assignments"),
    course,
    courseAssignments,
    state.completedIds,
    handleToggleComplete
  );
  showSection("course-details");
}

async function handleToggleComplete(assignmentId) {
  const isDone = state.completedIds.has(assignmentId);
  await toggleAssignmentCompletion(state.user?.uid, assignmentId, isDone);
  await refreshData();
  if (state.selectedCourseId) {
    openCourseDetails(state.selectedCourseId);
  }
}

function handleEditCourse(courseId) {
  const course = state.courses.find((c) => c.id === courseId);
  if (!course) return;
  state.editingCourseId = courseId;
  document.getElementById("course-code").value = course.code || "";
  document.getElementById("course-name").value = course.name || "";
  document.getElementById("course-instructor").value = course.instructor || "";
  document.getElementById("course-description").value = course.description || "";
  addCourseForm.querySelector("h3").textContent = "Edit Course";
  addCourseForm.querySelector("button[type='submit']").textContent = "Update Course";
  addCourseForm.classList.remove("hidden");
  addCourseForm.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

async function handleDeleteCourse(courseId) {
  const course = state.courses.find((c) => c.id === courseId);
  if (!course) return;
  if (!confirm(`Delete "${course.code} — ${course.name}"?`)) return;
  await deleteCourse(courseId);
  if (state.editingCourseId === courseId) resetCourseForm();
  await refreshData();
}

function renderAll() {
  const isAdmin = state.role === "admin";
  renderDashboard();
  populateCourseDropdown();
  renderCourseList(
    document.getElementById("courses-list"),
    state.courses,
    openCourseDetails,
    isAdmin,
    handleEditCourse,
    handleDeleteCourse
  );
  renderAssignmentsList(
    document.getElementById("assignments-list"),
    state.assignments,
    state.completedIds,
    handleToggleComplete,
    isAdmin
  );
}

addCourseForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const payload = {
    code: document.getElementById("course-code").value.trim(),
    name: document.getElementById("course-name").value.trim(),
    instructor: document.getElementById("course-instructor").value.trim(),
    description: document.getElementById("course-description").value.trim()
  };

  if (state.editingCourseId) {
    await updateCourse(state.editingCourseId, payload);
  } else {
    await createCourse({
      ...payload,
      createdBy: state.user?.uid || "anonymous"
    });
  }
  resetCourseForm();
  await refreshData();
});

addAssignmentForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const courseId = document.getElementById("assignment-course").value;
  const course = state.courses.find((c) => c.id === courseId);
  if (!course) return;

  await createAssignment({
    courseId,
    courseCode: course.code,
    title: document.getElementById("assignment-title").value.trim(),
    deadline: document.getElementById("assignment-deadline").value,
    description: document.getElementById("assignment-description").value.trim(),
    createdBy: state.user?.uid || "anonymous"
  });
  addAssignmentForm.reset();
  addAssignmentForm.classList.add("hidden");
  await refreshData();
});

// Boot
if (!isFirebaseConfigured) {
  configWarning?.classList.remove("hidden");
  document.getElementById("user-name").textContent = "Preview Mode";
  document.getElementById("user-email").textContent = "Add Firebase keys to sign in";
  renderAll();
} else {
  watchAuth(async (user) => {
    state.user = user;
    state.role = await getUserRole(user.uid);
    const label = state.role === "admin" ? "Admin" : "Student";
    document.getElementById("user-name").textContent = `${user.displayName || "ITU Student"} (${label})`;
    document.getElementById("user-email").textContent = user.email || "";
    applyRoleUI();
    await refreshData();
  });
}
