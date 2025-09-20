import { auth, provider, db } from "./firebase-config.js";
import { signInWithPopup, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
import { ref, set } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-database.js";

// Elements
const googleBtn = document.getElementById("googleSignInBtn");
const logoutBtn = document.getElementById("logoutBtn");
// Auth State
onAuthStateChanged(auth, (user) => {
  if (window.location.pathname.endsWith("dashboard.html")) {
    if (user) {
      if (userName) userName.textContent = user.displayName;
    } else {
      alert("❌ Access Denied. Please sign in.");
      window.location.href = "index.html";
    }
  }
});

// Logout
if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    await signOut(auth);
    alert("Logged out!");
    window.location.href = "index.html";
  });
}
