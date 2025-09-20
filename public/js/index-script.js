import { auth, provider, db } from "./firebase-config.js";
import { signInWithPopup, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
import { ref, set } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-database.js";

// Elements
const googleBtn = document.getElementById("googleSignInBtn"); // only in index.html
const logoutBtn = document.getElementById("logoutBtn");       // only in dashboard.html
const userName = document.getElementById("userName");         // only in dashboard.html
const userPhoto = document.getElementById("userPhoto");       // only in dashboard.html
const agreeTerms = document.getElementById("agreeTerms");     // only in index.html

// Terms modal (only in index.html)
const modal = document.getElementById("termsModal");
const showTerms = document.getElementById("showTerms");
const closeBtn = document.querySelector(".close");

// ================== SIGN IN (index.html) ==================
if (googleBtn) {
  googleBtn.addEventListener("click", async () => {
    if (agreeTerms && !agreeTerms.checked) {
      alert("⚠️ Please agree to the Terms & Agreement first!");
      return;
    }
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      // Save user to Realtime Database
      await set(ref(db, "users/" + user.uid), {
        name: user.displayName,
        email: user.email,
        photo: user.photoURL
      });

      alert("✅ Welcome " + user.displayName + " 🎉");
      window.location.href = "dashboard.html";
    } catch (error) {
      console.error(error);
      alert("❌ Sign-in failed: " + error.message);
    }
  });
}

// ================== LOGOUT (dashboard.html) ==================
if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    try {
      await signOut(auth);
      alert("👋 You have logged out!");
      window.location.href = "index.html";
    } catch (error) {
      console.error(error);
      alert("❌ Logout failed: " + error.message);
    }
  });
}

// ================== TERMS MODAL ==================
if (showTerms) {
  showTerms.addEventListener("click", (e) => {
    e.preventDefault();
    modal.style.display = "flex";
  });
}

if (closeBtn) {
  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });
}

window.onclick = (event) => {
  if (event.target === modal) {
    modal.style.display = "none";
  }
};

// ================== AUTH STATE GUARD ==================
onAuthStateChanged(auth, (user) => {
  const path = window.location.pathname;

  if (user) {
    // If logged in but still on index, redirect to dashboard
    if (path.includes("index.html")) {
      window.location.href = "dashboard.html";
    }
    // Show user info in dashboard
    if (userName) userName.textContent = "Hello, " + user.displayName;
    if (userPhoto) userPhoto.src = user.photoURL;
  } else {
    // If not logged in and tries to access dashboard, reject
    if (path.includes("dashboard.html")) {
      alert("⚠️ Please sign in first!");
      window.location.href = "index.html";
    }
  }
});
