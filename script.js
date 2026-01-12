document.addEventListener('DOMContentLoaded', function() {
    // Get the root element to set CSS variables
    const root = document.documentElement;
    
    // --- Custom Cursor ---
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    if (cursorDot && cursorOutline) {
        // Update CSS variables with mouse coordinates
        window.addEventListener('mousemove', function(e) {
            root.style.setProperty('--x', e.clientX + 'px');
            root.style.setProperty('--y',e.clientY + 'px');
        });

        // Add hover effect for links and buttons by changing the scale variable
        const links = document.querySelectorAll('a, button');
        links.forEach(link => {
            link.addEventListener('mouseenter', () => {
                root.style.setProperty('--scale', 1.7); // Enlarge the cursor outline
            });
            link.addEventListener('mouseleave', () => {
                root.style.setProperty('--scale', 1); // Reset to normal size
            });
        });
    }


    // --- Header Scroll Effect ---
    const header = document.querySelector('header');
    if (header) { // Check if header exists
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('bg-white', 'shadow-lg');
            } else {
                header.classList.remove('bg-white', 'shadow-lg');
            }
        });
    }

    // --- Smooth Scrolling ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetElement = document.querySelector(this.getAttribute('href'));
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    const menuToggle = document.getElementById("mobile-menu");
    const nav = document.querySelector(".nav");

    if (menuToggle && nav) {
        menuToggle.addEventListener("click", () => {
            nav.classList.toggle("show");
        });
    }

    // --- Popup Overlay and Modal JavaScript (Blog) ---
    const mainImageDivs = document.querySelectorAll('.news_list .list_inner .right .main');
    mainImageDivs.forEach(div => {
        const imageUrl = div.getAttribute('data-img-url');
        if (imageUrl) {
            div.style.backgroundImage = `url('${imageUrl}')`;
        }
    });

    const readMoreButtons = document.querySelectorAll('.orido_tm_simple_button a.line_effect');
    if (readMoreButtons.length > 0) {
        // Create modal elements only if there are buttons to trigger them
        const modalOverlay = document.createElement('div');
        modalOverlay.classList.add('orido_tm_modalbox_overlay');
        document.body.appendChild(modalOverlay);

        const modalBox = document.createElement('div');
        modalBox.classList.add('orido_tm_modalbox');
        modalOverlay.appendChild(modalBox);

        const closeButton = document.createElement('span');
        closeButton.classList.add('close');
        closeButton.innerHTML = '&times;';
        modalBox.appendChild(closeButton);

        readMoreButtons.forEach(button => {
            button.addEventListener('click', (event) => {
                event.preventDefault();
                const listItem = event.target.closest('.list_inner');
                if (listItem) {
                    const hiddenDetails = listItem.querySelector('.news_hidden_details');
                    const popupInformation = hiddenDetails ? hiddenDetails.innerHTML : '';
                    const postTitle = listItem.querySelector('.left .title h3 a').textContent;
                    const mainImageDiv = listItem.querySelector('.right .main');
                    const imageUrl = mainImageDiv ? mainImageDiv.getAttribute('data-img-url') : '';
                    const author = listItem.querySelector('.left .metabox ul li:first-child span a').textContent;
                    const date = listItem.querySelector('.left .metabox ul li:last-child span').textContent;

                    modalBox.innerHTML = ''; // Clear previous content
                    modalBox.appendChild(closeButton); // Re-append close button

                    if (imageUrl) {
                        const popupImageWrapper = document.createElement('div');
                        popupImageWrapper.classList.add('modal_image_wrapper');
                        const popupImage = document.createElement('div');
                        popupImage.classList.add('main_modal_image');
                        popupImage.style.backgroundImage = `url('${imageUrl}')`;
                        popupImageWrapper.appendChild(popupImage);
                        modalBox.appendChild(popupImageWrapper);
                    }

                    const metaboxPopup = document.createElement('div');
                    metaboxPopup.classList.add('metabox_popup');
                    metaboxPopup.innerHTML = `<ul><li><span><a class="text-main-color" href="#">${author}</a></span></li><li><span>${date}</span></li></ul>`;
                    modalBox.appendChild(metaboxPopup);

                    const titleElement = document.createElement('h3');
                    titleElement.textContent = postTitle;
                    modalBox.appendChild(titleElement);

                    const contentWrapper = document.createElement('div');
                    contentWrapper.classList.add('modal_text_content');
                    contentWrapper.innerHTML = popupInformation;
                    modalBox.appendChild(contentWrapper);

                    modalOverlay.style.display = 'flex';
                    document.body.style.overflow = 'hidden';
                }
            });
        });

        closeButton.addEventListener('click', () => {
            modalOverlay.style.display = 'none';
            document.body.style.overflow = '';
        });

        modalOverlay.addEventListener('click', (event) => {
            if (event.target === modalOverlay) {
                modalOverlay.style.display = 'none';
                document.body.style.overflow = '';
            }
        });
    }
});

// Functions will run after the DOM content has loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // --- LOGIC FOR TEXT LOAD ANIMATION ---
    const elementsToAnimate = document.querySelectorAll('.animated-text');
    
    elementsToAnimate.forEach((el) => {
        const delay = el.style.transitionDelay || '0s'; // Get delay from inline style
        setTimeout(() => {
            el.classList.add('visible');
        }, parseFloat(delay) * 1000);
    });

    // --- LOGIC FOR TYPING EFFECT ---
    const typedTextSpan = document.getElementById("typed-designation");
    
    if (typedTextSpan) {
        const textArray = ["Web Designer.", "Developer.", "Freelancer."];
        const typingDelay = 150; 
        const erasingDelay = 100; 
        const newTextDelay = 2000; 
        let textArrayIndex = 0; 
        let charIndex = 0; 

        function type() {
            if (charIndex < textArray[textArrayIndex].length) {
                typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
                charIndex++;
                setTimeout(type, typingDelay);
            } else {
                setTimeout(erase, newTextDelay);
            }
        }

        function erase() {
            if (charIndex > 0) {
                typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
                charIndex--;
                setTimeout(erase, erasingDelay);
            } else {
                textArrayIndex++;
                if (textArrayIndex >= textArray.length) textArrayIndex = 0;
                setTimeout(type, typingDelay + 500);
            }
        }
        
        setTimeout(type, 1200);
    }

    // --- CONTACT FORM & EMAILJS LOGIC ---
    const sayHelloBtn = document.getElementById('sayHelloBtn');
    const contactModal = document.getElementById('contactModal');
    const contactModalCloseButton = document.querySelector('#contactModal .close-button'); 
    
    // Select the specific send button by the ID we added in HTML
    const sendEmailBtn = document.getElementById('sendEmailBtn');
    // Select the status message placeholder
    const statusMsg = document.getElementById('form-status');
    
    const formInputs = document.querySelectorAll('#contactModal input, #contactModal textarea'); 

    // Function to show the modal
    function showModal() {
        if (!contactModal) return;
        contactModal.classList.remove('hidden');
        setTimeout(() => {
            contactModal.classList.add('show');
        }, 10);
        document.body.style.overflow = 'hidden'; 
    }

    // Function to close the modal
    function closeModal() {
        if (!contactModal) return;
        contactModal.classList.remove('show');
        contactModal.addEventListener('transitionend', function handler() {
            contactModal.classList.add('hidden');
            document.body.style.overflow = ''; 
            contactModal.removeEventListener('transitionend', handler);
        });
    }

    // Function to clear form fields
    function clearFormFields() {
        formInputs.forEach(input => {
            input.value = ''; 
        });
    }

    // Event listener for "Say Hello"
    if (sayHelloBtn) { 
        sayHelloBtn.addEventListener('click', showModal);
    }

    // Event listener for Close Button
    if (contactModalCloseButton) {
        contactModalCloseButton.addEventListener('click', closeModal);
    }

    // --- UPDATED EMAIL SENDING LOGIC ---
    if (sendEmailBtn) {
        sendEmailBtn.addEventListener('click', (event) => {
            event.preventDefault();
            
            // 1. Get Values
            const name = document.getElementById('contact-name').value;
            const phone = document.getElementById('contact-phone').value;
            const email = document.getElementById('contact-email').value;
            const subject = document.getElementById('contact-subject').value;
            const message = document.getElementById('contact-message').value;

            // 2. Basic Validation
            if (!name || !email || !message) {
                if (statusMsg) {
                    statusMsg.textContent = "Please fill in Name, Email, and Message.";
                    statusMsg.style.color = "red";
                }
                return;
            }

            // 3. Prepare parameters for EmailJS
            const templateParams = {
                from_name: name,
                phone_number: phone,
                reply_to: email,
                subject: subject,
                message: message
            };

            // 4. Change button text to show loading
            const originalText = sendEmailBtn.innerHTML;
            sendEmailBtn.innerHTML = 'Sending...';
            sendEmailBtn.disabled = true;

            // 5. Send via EmailJS
            // REPLACE THESE WITH YOUR ACTUAL IDS FROM EMAILJS DASHBOARD
            emailjs.send('service_icsxz1r', 'template_27u0q97', templateParams)
                .then(function(response) {
                    console.log('SUCCESS!', response.status, response.text);
                    if (statusMsg) {
                        statusMsg.textContent = "Message sent successfully!";
                        statusMsg.style.color = "green";
                    }
                    
                    // Clear form
                    clearFormFields();
                    
                    // Reset button and close modal after a delay
                    setTimeout(() => {
                        sendEmailBtn.innerHTML = originalText;
                        sendEmailBtn.disabled = false;
                        if (statusMsg) statusMsg.textContent = "";
                        closeModal();
                    }, 2000);
                    
                }, function(error) {
                    console.log('FAILED...', error);
                    if (statusMsg) {
                        statusMsg.textContent = "Failed to send. Please try again.";
                        statusMsg.style.color = "red";
                    }
                    sendEmailBtn.innerHTML = originalText;
                    sendEmailBtn.disabled = false;
                });
        });
    }

    // Close modal when clicking on overlay
    if (contactModal) { 
        contactModal.addEventListener('click', (event) => {
            if (event.target === contactModal) {
                closeModal();
            }
        });
    }

    // Close modal with Escape key
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && contactModal && contactModal.classList.contains('show')) {
            closeModal();
        }
    });
});