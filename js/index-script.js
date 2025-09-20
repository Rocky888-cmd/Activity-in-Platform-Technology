import { auth, provider, db } from "./firebase-config.js";
import { signInWithPopup, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
import { ref, set } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-database.js";

// Elements
const googleBtn = document.getElementById("googleSignInBtn");
const logoutBtn = document.getElementById("logoutBtn");
const userName = document.getElementById("userName");
// Elements
const agreeTerms = document.getElementById("agreeTerms");

// Terms modal
const modal = document.getElementById("termsModal");
const showTerms = document.getElementById("showTerms");
const closeBtn = document.querySelector(".close");

// Sign In
if (googleBtn) {
  googleBtn.addEventListener("click", async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      // Save to Realtime Database
      set(ref(db, "users/" + user.uid), {
        name: user.displayName,
        email: user.email,
        photo: user.photoURL
      });

      alert("Welcome " + user.displayName + " 🎉");
      window.location.href = "dashboard.html";
    } catch (error) {
      console.error(error);
      alert("Sign-in failed!");
    }
  });
}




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

