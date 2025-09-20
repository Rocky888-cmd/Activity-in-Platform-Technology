import { auth } from "./firebase-config.js";
import { signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

// Elements
const logoutBtn = document.getElementById("logoutBtn");
const userName = document.getElementById("userName");
const userPhoto = document.getElementById("userPhoto");
const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

// Toggle sidebar (mobile)
if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    sidebar.classList.toggle("active");
  });
}

// Logout button
if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    await signOut(auth);
    alert("👋 You have logged out!");
    window.location.href = "index.html";
  });
}

// Auth Guard
onAuthStateChanged(auth, (user) => {
  if (user) {
    // Show user info
    if (userName) userName.textContent = user.displayName;
    if (userPhoto) userPhoto.src = user.photoURL;

    // Auto logout after 30 minutes
    setTimeout(async () => {
      await signOut(auth);
      alert("⏰ Session expired! Please log in again.");
      window.location.href = "index.html";
    }, 30 * 60 * 1000); // 30 minutes
  } else {
    alert("⚠️ Please sign in first!");
    window.location.href = "index.html";
  }
});
