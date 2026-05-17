// Import necessary Firebase modules from CDNs
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getAuth, signInAnonymously, signInWithCustomToken } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { getFirestore, setLogLevel } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

// Global Firebase variables provided by the environment
// These variables ensure the app can connect to the Canvas environment's Firebase instance.
const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';
const firebaseConfig = typeof __firebase_config !== 'undefined' ? JSON.parse(__firebase_config) : {};
const initialAuthToken = typeof __initial_auth_token !== 'undefined' ? __initial_auth_token : null;

let app;
let db;
let auth;
let userId = 'anonymous';

/**
 * Initializes Firebase and authenticates the user.
 * Tries to sign in with a custom token if available, otherwise signs in anonymously.
 */
async function initializeFirebase() {
    try {
        if (Object.keys(firebaseConfig).length > 0) {
            app = initializeApp(firebaseConfig);
            db = getFirestore(app);
            auth = getAuth(app);
            
            // Set log level for debugging
            setLogLevel('debug'); 

            if (initialAuthToken) {
                await signInWithCustomToken(auth, initialAuthToken);
            } else {
                await signInAnonymously(auth);
            }

            if (auth.currentUser) {
                userId = auth.currentUser.uid;
                console.log("Firebase initialized. User ID:", userId);
            }
        } else {
            console.warn("Firebase config is missing. Firestore features disabled.");
        }
    } catch (error) {
        console.error("Error during Firebase initialization or authentication:", error);
    }
}

// Initialize Firebase when the window has fully loaded
window.addEventListener('load', initializeFirebase);


/**
 * Simple Toast/Notification Box utility function.
 * @param {string} message The message to display to the user.
 * @param {string} type 'gold' for success/info, 'error' for errors.
 */
function showToast(message, type = 'info') {
    // Find or create the container for toasts
    const toastContainer = document.querySelector('.toast-container') || document.createElement('div');
    toastContainer.className = 'toast-container fixed bottom-20 right-5 z-50 space-y-2';
    document.body.appendChild(toastContainer);

    // Create the toast element
    const toast = document.createElement('div');
    toast.className = `p-3 rounded-lg shadow-xl text-sm transition-opacity duration-300`;
    
    // Apply styling based on type
    if (type === 'gold') {
        // bg-app-gold and text-app-dark-bg colors are defined in the HTML <style> block using CSS variables
        toast.classList.add('bg-app-gold', 'text-app-dark-bg');
    } else if (type === 'error') {
        toast.classList.add('bg-red-600', 'text-white');
    } else {
        toast.classList.add('bg-gray-700', 'text-white');
    }

    toast.textContent = message;
    toastContainer.appendChild(toast);

    // Auto-hide the toast
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}


// --- Form Handling Logic ---
const loginForm = document.getElementById('loginForm');

if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('username').value;
        // Password is not accessed directly for security best practices.
        
        // In a completed app, this would call Firebase Auth methods like: 
        // signInWithEmailAndPassword(auth, email, password);
        
        console.log(`Attempting login for user: ${username}`);
        
        // Show user feedback using the custom toast function
        showToast("Login attempt sent. (Functionality disabled in this preview)", 'gold');
    });

}
