        // --- Application Logic ---
        document.addEventListener('DOMContentLoaded', () => {
            /**
             * Simple Toast/Notification Box utility function.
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

            // --- Interaction Feature Implementations ---
            
            // Heart Toggle (Like/Unlike)
            const likeButton = document.getElementById('like-btn');
            const likeIcon = likeButton ? likeButton.querySelector('i') : null;
            let isHearted = false; 

            if (likeButton && likeIcon) {
                likeButton.addEventListener('click', () => {
                    isHearted = !isHearted; // Toggle the state
                    
                    if (isHearted) {
                        // HEART action: solid gold
                        likeIcon.classList.remove('far');
                        likeIcon.classList.add('fas', 'text-app-gold');
                    } else {
                        // UNHEART action: outlined
                        likeIcon.classList.remove('fas', 'text-app-gold');
                        likeIcon.classList.add('far');
                    }
                });
            }

            // Save Toggle (Star Icon)
            // NOTE: This assumes the save button in the HTML has the ID 'save-btn'
            const saveButton = document.getElementById('save-btn');
            const saveIcon = saveButton ? saveButton.querySelector('i') : null;
            let isSaved = false;

            if (saveButton && saveIcon) {
                saveButton.addEventListener('click', () => {
                    isSaved = !isSaved;
                    
                    if (isSaved) {
                        saveIcon.classList.remove('far');
                        saveIcon.classList.add('fas', 'text-app-gold');
                        showToast("Video saved!", 'gold');
                    } else {
                        saveIcon.classList.remove('fas', 'text-app-gold');
                        saveIcon.classList.add('far');
                        showToast("Video unsaved.", 'info');
                    }
                });
            }
            
            // 1. Back button functionality (Header)
            document.getElementById('back-btn').addEventListener('click', () => {
                window.location.href = 'vibe_videos.html';
            });
            
            // 2. Share to Chat button
            document.getElementById('share-btn').addEventListener('click', () => {
                showToast("Video shared to chat!", 'gold');
            });

            // The download button is currently handled by a temporary download-btn in the header. 
            // I'm assuming you want to use the 'Share to Chat' and 'Save' buttons shown in your design,
            // which are likely replacing the 'Download' button in the main header area. 
            // I'll keep the download one for now, but focus on the main interaction bar actions.
            
            // 3. Send Comment functionality
            document.getElementById('send-comment-btn').addEventListener('click', () => {
                const commentInput = document.getElementById('comment-input');
                if (commentInput.value.trim() !== "") {
                    showToast("Comment added successfully!", 'gold');
                    commentInput.value = ""; // Clear input
                } else {
                    showToast("Please enter a comment.", 'info');
                }
            });

            // 4. Suggested Videos click (placeholder)
            document.querySelectorAll('.suggestion-card').forEach(card => {
                card.addEventListener('click', () => {
                    showToast("Loading suggested video...", 'info');
                });
            });

            // 5. Bottom Navigation Bar click handlers (Search and Profile are placeholders)
            const navSearch = document.getElementById('nav-search');
            const navProfile = document.getElementById('nav-profile');

            navSearch.addEventListener('click', (e) => {
                e.preventDefault();
                showToast("Search is coming soon!", 'info');
            });

            navProfile.addEventListener('click', (e) => {
                e.preventDefault();
                showToast("Profile settings are coming soon!", 'info');
            });
        });
