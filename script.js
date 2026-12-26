
import { initializeApp } from
"https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    updateProfile
} from
"https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

// FIREBASE CONFIGURATION
const firebaseConfig = {
    apiKey: "AIzaSyBwSixkt5zkbjo9aHICaf0CQ4Eqs0vZexc",
    authDomain: "carl-utbo.firebaseapp.com",
    projectId: "carl-utbo",
    storageBucket: "carl-utbo.firebasestorage.app",
    messagingSenderId: "204048210285",
    appId: "1:204048210285:web:d9661afe6b8f7342dda264",
    measurementId: "G-L2SYCPPX2X"
};

// INITIALIZE FIREBASE
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// GOOGLE SITES HOME PAGE
const homePage =
"https://sites.google.com/view/carl-jefferson-utbo/home";

// ELEMENTS
const signupForm = document.getElementById("signupForm");
const signinForm = document.getElementById("signinForm");

const signupTab = document.getElementById("signupTab");
const signinTab = document.getElementById("signinTab");

// SWITCH TO SIGN UP
signupTab.addEventListener("click", () => {
    signupForm.classList.remove("hidden");
    signinForm.classList.add("hidden");

    signupTab.classList.add("active");
    signinTab.classList.remove("active");
});

// SWITCH TO SIGN IN
signinTab.addEventListener("click", () => {
    signinForm.classList.remove("hidden");
    signupForm.classList.add("hidden");

    signinTab.classList.add("active");
    signupTab.classList.remove("active");
});

// SIGN UP
signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;
    const confirmPassword =
        document.getElementById("confirmPassword").value;

    const message = document.getElementById("signupMessage");
    const button = document.getElementById("signupButton");

    message.textContent = "";

    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match.";
        return;
    }

    button.disabled = true;
    button.textContent = "CREATING ACCOUNT...";

    try {
        const userCredential =
            await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

        await updateProfile(userCredential.user, {
            displayName: name
        });

        message.textContent = "Account created successfully!";

        setTimeout(() => {
            window.location.href = homePage;
        }, 1500);

    } catch (error) {
        message.textContent = getErrorMessage(error.code);
        button.disabled = false;
        button.textContent = "CREATE ACCOUNT";
    }
});

// SIGN IN
signinForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("signinEmail").value.trim();
    const password =
        document.getElementById("signinPassword").value;

    const message = document.getElementById("signinMessage");
    const button = document.getElementById("signinButton");

    message.textContent = "";

    button.disabled = true;
    button.textContent = "SIGNING IN...";

    try {
        await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        message.textContent = "Welcome back to LUXORA!";

        setTimeout(() => {
            window.location.href = homePage;
        }, 1500);

    } catch (error) {
        message.textContent = getErrorMessage(error.code);
        button.disabled = false;
        button.textContent = "SIGN IN";
    }
});

// ERROR MESSAGES
function getErrorMessage(code) {
    const errors = {
        "auth/email-already-in-use":
            "This email is already registered.",

        "auth/invalid-email":
            "Please enter a valid email address.",

        "auth/weak-password":
            "Password must be at least 6 characters.",

        "auth/invalid-credential":
            "Incorrect email or password.",

        "auth/operation-not-allowed":
            "Please enable Email/Password in Firebase.",

        "auth/unauthorized-domain":
            "Please authorize your Vercel domain in Firebase."
    };

    return errors[code] || "Something went wrong. Please try again.";
}

// OPEN SIGN IN TAB IF URL HAS ?mode=signin
if (new URLSearchParams(window.location.search).get("mode") === "signin") {
    signinTab.click();
}
