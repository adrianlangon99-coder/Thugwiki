import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";

// Firebase configuration using your exact credentials
const firebaseConfig = {
  apiKey: "AIzaSyD_Ackc4JfTZYWJHYNCWxLafnwAqJrFQ",
  authDomain: "thugwiki-ffc4f.firebaseapp.com",
  projectId: "thugwiki-ffc4f",
  storageBucket: "thugwiki-ffc4f.firebasestorage.app",
  messagingSenderId: "173306478841",
  appId: "1:173306478841:web:ce40297f76906e6dc6e228"
};

// Initialize Firebase Core and Auth modules once globally
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

document.addEventListener('DOMContentLoaded', () => {

  // --- 1. Your Custom Password Visibility Toggle Logic ---
  const togglePasswordBtn = document.getElementById('toggle-password-btn');
  const passwordInput = document.getElementById('password');

  if (togglePasswordBtn && passwordInput) {
    togglePasswordBtn.addEventListener('click', () => {
      // Check current type of input
      const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
      passwordInput.setAttribute('type', type);
      
      // Update SVG icon color to indicate active state visually
      if (type === 'text') {
        togglePasswordBtn.style.color = '#ffffff'; // Highlighted when visible
      } else {
        togglePasswordBtn.style.color = '#94a3b8'; // Muted when hidden
      }
    });
  }

  // --- 2. Live Firebase Email/Password Authentication Flow ---
  const loginForm = document.getElementById('login-form');
  const errorBox = document.getElementById('login-error');
  const submitBtn = loginForm ? loginForm.querySelector('.auth-submit') : null;

  if (loginForm && submitBtn) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      // Reset UI elements, hide previous error box if present, set loading state
      if (errorBox) {
        errorBox.style.display = 'none';
        errorBox.innerText = '';
      }
      
      const originalText = submitBtn.innerText;
      submitBtn.innerText = 'Logging in...';
      submitBtn.style.opacity = '0.8';
      submitBtn.disabled = true;

      const email = document.getElementById('email').value.trim();
      const password = passwordInput.value;

      try {
        // Authenticate directly with the Firebase Web SDK module
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        console.log('Login logic triggered successfully!', userCredential.user);
        
        // Success redirect: routes to your main workspace app view
        window.location.href = 'app.html'; 
      } catch (error) {
        console.error('Firebase Auth Error:', error);
        
        // Restore interactive state of the login button on error
        submitBtn.innerText = originalText;
        submitBtn.style.opacity = '1';
        submitBtn.disabled = false;

        // Display the hidden error element and choose user-friendly feedback text
        if (errorBox) {
          errorBox.style.display = 'block';
          
          if (error.code === 'auth/invalid-credential' || error.code === 'auth/wrong-password' || error.code === 'auth/user-not-found') {
            errorBox.innerText = "Invalid email or password. Please try again.";
          } else if (error.code === 'auth/invalid-email') {
            errorBox.innerText = "Please enter a valid email address.";
          } else if (error.code === 'auth/too-many-requests') {
            errorBox.innerText = "Access blocked due to multiple failed attempts. Try again later.";
          } else {
            errorBox.innerText = "An error occurred during log in: " + error.message;
          }
        } else {
          // Safety alert fallback if the error block layout isn't present in your current document structure
          alert("Login failed: Invalid email or password.");
        }
      }
    });
  }

  // --- 3. Live Google Sign-In Flow ---
  const googleBtn = document.getElementById('google-signin-btn');
  const provider = new GoogleAuthProvider();

  if (googleBtn) {
    googleBtn.addEventListener('click', async () => {
      // Clean up errors on new attempt
      if (errorBox) {
        errorBox.style.display = 'none';
        errorBox.innerText = '';
      }

      try {
        const result = await signInWithPopup(auth, provider);
        console.log('Google login success:', result.user);
        
        // Success redirect
        window.location.href = 'app.html';
      } catch (error) {
        console.error('Google sign-in error:', error);
        
        if (errorBox) {
          errorBox.style.display = 'block';
          if (error.code === 'auth/popup-closed-by-user') {
            errorBox.innerText = "Sign-in popup closed before finishing.";
          } else {
            errorBox.innerText = "Google sign-in encountered an error: " + error.message;
          }
        }
      }
    });
  }
});
