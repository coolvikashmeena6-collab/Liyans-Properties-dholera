document.addEventListener('DOMContentLoaded', () => {

    // Get modal elements
    const whatsappModal = document.getElementById('whatsapp-modal');
    const videoModal = document.getElementById('video-modal');

    // Get buttons that open modals
    const whatsappBtn = document.getElementById('whatsapp-btn');
    const videoBtn = document.getElementById('video-btn');

    // Get close buttons
    const closeBtns = document.querySelectorAll('.close-btn');

    // Get the video player and form
    const videoPlayer = document.getElementById('video-player');
    const whatsappForm = document.getElementById('whatsapp-form');
    const originalVideoSrc = videoPlayer.src;

    // --- Event Listeners to Open Modals ---

    // Open WhatsApp modal
    whatsappBtn.addEventListener('click', () => {
        whatsappModal.style.display = 'block';
    });

    // Open Video modal and play video
    videoBtn.addEventListener('click', () => {
        videoModal.style.display = 'block';
        // Ensure autoplay by setting src when modal is opened
        if (!videoPlayer.src.includes('autoplay=1')) {
            videoPlayer.src = originalVideoSrc;
        }
    });

    // --- Event Listeners to Close Modals ---

    // Close modals with the 'x' button
    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            closeAllModals();
        });
    });

    // Close modals by clicking outside of them
    window.addEventListener('click', (event) => {
        if (event.target === whatsappModal || event.target === videoModal) {
            closeAllModals();
        }
    });

    // --- Helper Function to Close All Modals ---
    function closeAllModals() {
        whatsappModal.style.display = 'none';
        videoModal.style.display = 'none';

        // Stop video playback by removing the src
        videoPlayer.src = '';
    }

    // --- WhatsApp Form Submission Logic ---
    whatsappForm.addEventListener('submit', function(event) {
        event.preventDefault();

        // Get form data
        const fullName = document.getElementById('full-name').value.trim();
        const email = document.getElementById('email').value.trim();
        const budget = document.getElementById('budget').value;
        const message = document.getElementById('message').value.trim();

        // Basic validation
        if (!fullName || !email || !budget) {
            alert('Please fill out all required fields.');
            return;
        }

        // The business phone number (do not display on page)
        const businessNumber = '917011487150';

        // Format the message for WhatsApp
        let formattedMessage = `Hello Liyans Properties, I'm interested in Dholera Smart City.\n\n`;
        formattedMessage += `Full Name: ${fullName}\n`;
        formattedMessage += `Email: ${email}\n`;
        formattedMessage += `Budget: ${budget}\n`;
        if (message) {
            formattedMessage += `Message: ${message}\n`;
        }

        // Create the WhatsApp URL
        const whatsappUrl = `https://wa.me/${businessNumber}?text=${encodeURIComponent(formattedMessage)}`;

        // Open WhatsApp in a new tab
        window.open(whatsappUrl, '_blank');

        // Close the modal after submission
        closeAllModals();

        // Optional: Send data to your server for storage
        const formData = { fullName, email, budget, message };
        fetch('/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData),
        })
        .then(response => response.json())
        .then(data => console.log('Lead saved:', data))
        .catch(error => console.error('Error saving lead:', error));
    });
});