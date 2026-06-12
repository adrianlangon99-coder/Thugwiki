// 1. ALL IMPORTS MUST BE AT THE TOP
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";
import { getFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js";

// 2. CONFIGURATION
const firebaseConfig = {
  apiKey: "AIzaSyD_Ackc4JfTZYWJHYNCWxLafnwAqJrFQ",
  authDomain: "thugwiki-ffc4f.firebaseapp.com",
  projectId: "thugwiki-ffc4f",
  storageBucket: "thugwiki-ffc4f.firebasestorage.app",
  messagingSenderId: "173306478841",
  appId: "1:173306478841:web:ce40297f76906e6dc6e228"
};

// 3. INITIALIZATION
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app); // Firestore ready to go

document.addEventListener('DOMContentLoaded', () => {

  const toggleBtns = document.querySelectorAll('.toggle-pwd-btn');
  toggleBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const input = e.currentTarget.previousElementSibling;
      const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
      input.setAttribute('type', type);
      e.currentTarget.style.color = (type === 'text') ? '#ffffff' : '#94a3b8';
    });
  });

  const signupForm = document.getElementById('signup-form');
  const pwdInput = document.getElementById('password');
  const confirmPwdInput = document.getElementById('confirm-password');
  const confirmGroup = confirmPwdInput.closest('.input-group');
  const submitBtn = signupForm ? signupForm.querySelector('.auth-submit') : null;

  if (signupForm && submitBtn) {
    signupForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      if (pwdInput.value !== confirmPwdInput.value) {
        confirmGroup.classList.add('has-error');
        return; 
      }
      
      confirmGroup.classList.remove('has-error');
      
      const originalText = submitBtn.innerText;
      submitBtn.innerText = 'Creating account...';
      submitBtn.style.opacity = '0.8';
      submitBtn.style.pointerEvents = 'none';

      try {
        const email = document.getElementById('email').value.trim();
        const password = pwdInput.value;
        const username = document.getElementById('username').value;

        // Firebase Auth: Create User
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Firebase Firestore: Save Profile
        await setDoc(doc(db, "users", user.uid), {
          username: username,
          email: email,
          createdAt: new Date().toISOString()
        });

        console.log('Account & Profile created successfully!');
        window.location.href = 'app.html';
      } catch (error) {
        console.error('Firebase Error:', error);
        
        const errorText = document.getElementById('password-error');
        if (errorText) {
          errorText.style.display = 'block';
          errorText.innerText = error.message;
        } else {
          alert("Error: " + error.message);
        }

        submitBtn.innerText = originalText;
        submitBtn.style.opacity = '1';
        submitBtn.style.pointerEvents = 'auto';
      }
    });

    confirmPwdInput.addEventListener('input', () => {
      confirmGroup.classList.remove('has-error');
    });
  }
});
