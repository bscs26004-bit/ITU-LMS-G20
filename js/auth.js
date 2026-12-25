import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { auth, db, isFirebaseConfigured } from "./firebase-config.js";

const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const tabLogin = document.getElementById("tab-login");
const tabRegister = document.getElementById("tab-register");
const authError = document.getElementById("auth-error");

function showError(message) {
  if (!authError) return;
  authError.textContent = message;
  authError.classList.remove("hidden");
}

function clearError() {
  if (!authError) return;
  authError.textContent = "";
  authError.classList.add("hidden");
}

function switchTab(mode) {
  clearError();
  const isLogin = mode === "login";
  tabLogin?.classList.toggle("active", isLogin);
  tabRegister?.classList.toggle("active", !isLogin);
  loginForm?.classList.toggle("hidden", !isLogin);
  registerForm?.classList.toggle("hidden", isLogin);
}

tabLogin?.addEventListener("click", () => switchTab("login"));
tabRegister?.addEventListener("click", () => switchTab("register"));

if (loginForm || registerForm) {
  if (!isFirebaseConfigured) {
    showError("Firebase is not configured yet. Update js/firebase-config.js first.");
  } else {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        window.location.href = "index.html";
      }
    });
  }
}

loginForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  clearError();
  if (!isFirebaseConfigured) return showError("Configure Firebase in js/firebase-config.js first.");

  const email = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value;

  try {
    await signInWithEmailAndPassword(auth, email, password);
    window.location.href = "index.html";
  } catch (err) {
    showError(err.message);
  }
});

registerForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  clearError();
  if (!isFirebaseConfigured) return showError("Configure Firebase in js/firebase-config.js first.");

  const name = document.getElementById("register-name").value.trim();
  const email = document.getElementById("register-email").value.trim();
  const password = document.getElementById("register-password").value;

  try {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName: name });
    await setDoc(doc(db, "users", cred.user.uid), {
      name,
      email,
      role: "student",
      createdAt: serverTimestamp()
    });
    window.location.href = "index.html";
  } catch (err) {
    showError(err.message);
  }
});

export function watchAuth(onAuthenticated) {
  if (!isFirebaseConfigured) {
    onAuthenticated(null);
    return;
  }
  onAuthStateChanged(auth, (user) => {
    if (!user) {
      window.location.href = "login.html";
      return;
    }
    onAuthenticated(user);
  });
}

export async function getUserRole(uid) {
  if (!isFirebaseConfigured || !db || !uid) return "student";
  try {
    const snap = await getDoc(doc(db, "users", uid));
    return snap.exists() && snap.data().role === "admin" ? "admin" : "student";
  } catch {
    return "student";
  }
}

export async function logoutUser() {
  if (!isFirebaseConfigured || !auth) return;
  await signOut(auth);
  window.location.href = "login.html";
}
