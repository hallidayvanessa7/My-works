// --- Tailwind Configuration (Must run before the DOM loads) ---
tailwind.config = {
    theme: {
        extend: {
            colors: {
                'app-gold': '#D4AF37',
                'app-dark-bg': '#101010',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        }
    }
}

// --- Application Logic (Runs after the DOM is fully loaded) ---
document.addEventListener('DOMContentLoaded', () => {
    /**
     * Simple Toast/Notification Box utility function.
     * @param {string} message The message to display to the user.
     * @param {string} type 'gold' for success/info, 'error' for errors.
     */
    function showToast(message, type = 'info') {
        const toastContainer = document.querySelector('.toast-container');
        if (!toastContainer) {
            console.error("Toast container not found.");
            return;
        }

        const toast = document.createElement('div');
        toast.className = `p-3 rounded-lg shadow-xl text-sm transition-opacity duration-300`;
        
        if (type === 'gold') {
            toast.classList.add('bg-[#D4AF37]', 'text-[#101010]');
        } else if (type === 'error') {
            toast.classList.add('bg-red-600', 'text-white');
        } else {
            toast.classList.add('bg-gray-700', 'text-white');
        }

        toast.textContent = message;
        toastContainer.appendChild(toast);

        // Hide and remove the toast after 3 seconds
        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // 1. Placeholder for video play action
    document.querySelectorAll('.video-placeholder').forEach(placeholder => {
        placeholder.addEventListener('click', () => {
            showToast("Playing video... (simulated)", 'gold');
        });
    });

    // 2. Placeholder for "Add a comment" send button
    document.querySelector('.send-icon-btn').addEventListener('click', () => {
        const commentInput = document.querySelector('.comment-input-wrapper input');
        if (commentInput.value.trim() !== "") {
            showToast("Comment sent!", 'gold');
            commentInput.value = ""; // Clear input
        } else {
            showToast("Please enter a comment.", 'info');
        }
    });

    // 3. Placeholder for "Share to Contacts" button
    document.querySelector('.mb-4 > button').addEventListener('click', () => {
        showToast("Sharing to contacts... (simulated)", 'gold');
    });

    // 4. Navigation Bar Click Handlers (Search and Profile are placeholders)
    const navSearch = document.getElementById('nav-search');
    const navProfile = document.getElementById('nav-profile');
    const navHome = document.getElementById('nav-home');

    navSearch.addEventListener('click', (e) => {
        e.preventDefault();
        showToast("Search is coming soon!", 'info');
    });

    navProfile.addEventListener('click', (e) => {
        e.preventDefault();
        showToast("Profile settings are coming soon!", 'info');
    });

    // The Home link handles navigation back to home.html
    navHome.addEventListener('click', (e) => {
        // You could add a toast here, but usually, a link just navigates.
    });
});
