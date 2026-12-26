
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    updateProfile,
    signOut
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

// FIREBASE CONFIGURATION
const firebaseConfig = {
    apiKey: "AIzaSyBwSixkt5zkbjo9aHICaf0CQ4Eqs0vZexc",
    authDomain: "carl-utbo.firebaseapp.com",
    projectId: "carl-utbo",
    storageBucket: "carl-utbo.firebasestorage.app",
    messagingSenderId: "204048210285",
    appId: "1:204048210285:web:d9661afe6b8f7342dda264",
    measurementId: "G-L2SYCPPX2H"
};

// INITIALIZE FIREBASE
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// SIGN UP FUNCTION
document.getElementById("signupForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    const message = document.getElementById("signupMessage");
    const button = document.getElementById("signupButton");

    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match!";
        return;
    }

    button.disabled = true;
    button.textContent = "CREATING ACCOUNT...";

    try {
        const userCredential = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        await updateProfile(userCredential.user, {
            displayName: name
        });

        message.textContent = "Account created successfully!";

        setTimeout(() => {
            window.location.reload();
        }, 1500);

    } catch (error) {
        message.textContent = getFirebaseError(error.code);
        button.disabled = false;
        button.textContent = "CREATE ACCOUNT";
    }
});

// SIGN IN FUNCTION
document.getElementById("signinForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("signinEmail").value.trim();
    const password = document.getElementById("signinPassword").value;

    const message = document.getElementById("signinMessage");
    const button = document.getElementById("signinButton");

    button.disabled = true;
    button.textContent = "SIGNING IN...";

    try {
        await signInWithEmailAndPassword(auth, email, password);

        message.textContent = "Welcome back to LUXORA!";

        setTimeout(() => {
            window.location.reload();
        }, 1500);

    } catch (error) {
        message.textContent = getFirebaseError(error.code);
        button.disabled = false;
        button.textContent = "SIGN IN";
    }
});

// SIGN OUT FUNCTION
async function logoutUser() {
    try {
        await signOut(auth);
        alert("You have signed out successfully.");
        window.location.reload();
    } catch (error) {
        alert(error.message);
    }
}

// FIREBASE ERROR MESSAGES
function getFirebaseError(code) {
    const errors = {
        "auth/email-already-in-use": "Email is already registered.",
        "auth/invalid-email": "Please enter a valid email.",
        "auth/weak-password": "Password must have at least 6 characters.",
        "auth/invalid-credential": "Incorrect email or password.",
        "auth/user-disabled": "This account has been disabled.",
        "auth/operation-not-allowed": "Enable Email/Password in Firebase.",
        "auth/unauthorized-domain": "Authorize your website domain in Firebase."
    };

    return errors[code] || "Something went wrong. Please try again.";
}

// CHECK LOGIN STATUS
import { onAuthStateChanged } from
"https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

onAuthStateChanged(auth, (user) => {
    if (user) {
        console.log("Logged in:", user.email);
        console.log("Name:", user.displayName);
    } else {
        console.log("No user is currently signed in.");
    }
});

// Make logout available to HTML if needed
window.logoutUser = logoutUser;
