/**
 * LiftOS Landing Page - Form Submission & Analytics
 *
 * This script handles:
 * - Form submission to Google Forms (default) or alternative providers
 * - Client-side validation
 * - Button state management (loading, success, error)
 * - Optional analytics tracking via Plausible
 * - FAQ interaction tracking
 */

// ============================================
// CONFIGURATION
// ============================================

// OPTION A: Google Forms (Default, Recommended)
const GOOGLE_FORMS_CONFIG = {
    enabled: true,
    // Replace with your Google Form ID (from the form URL)
    formId: 'YOUR_GOOGLE_FORM_ID',
    // Map these to your actual form entry IDs
    // To find: inspect your form fields and look for name="entry.XXXXXXXX"
    entryIds: {
        email: 'entry.123456789',
        currentTool: 'entry.987654321',
        trainingStyle: 'entry.456789123',
        frustration: 'entry.321654987'
    }
};

// OPTION B: Formspree (Alternative)
const FORMSPREE_CONFIG = {
    enabled: false,
    // Replace with your Formspree form ID
    formId: 'YOUR_FORMSPREE_ID'
};

// OPTION C: Mailchimp (Alternative)
const MAILCHIMP_CONFIG = {
    enabled: false,
    // Replace with your Mailchimp form action URL
    actionUrl: 'YOUR_MAILCHIMP_ACTION_URL'
};

// Analytics Configuration
const ANALYTICS_CONFIG = {
    // Set to true if Plausible script is loaded in HTML
    enabled: false,
    events: {
        submit: 'waitlist_submit',
        success: 'waitlist_success',
        error: 'waitlist_error',
        faqOpen: 'faq_open'
    }
};

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Track analytics event (Plausible)
 */
function trackEvent(eventName, props = {}) {
    if (ANALYTICS_CONFIG.enabled && window.plausible) {
        window.plausible(eventName, { props });
    }
}

/**
 * Validate email format
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Update button state
 */
function setButtonState(button, state) {
    button.classList.remove('loading', 'success', 'error');

    if (state === 'loading') {
        button.classList.add('loading');
        button.disabled = true;
    } else if (state === 'success') {
        button.classList.add('success');
        button.querySelector('.btn-text').textContent = 'You\'re on the list!';
        button.disabled = true;
    } else if (state === 'error') {
        button.classList.add('error');
        button.querySelector('.btn-text').textContent = 'Try again';
        button.disabled = false;
    } else {
        // Reset
        button.classList.remove('loading', 'success', 'error');
        button.querySelector('.btn-text').textContent = 'Get Early Access';
        button.disabled = false;
    }
}

/**
 * Show form message
 */
function showMessage(type) {
    const successMsg = document.getElementById('form-success');
    const errorMsg = document.getElementById('form-error');

    successMsg.classList.remove('show');
    errorMsg.classList.remove('show');

    if (type === 'success') {
        successMsg.classList.add('show');
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else if (type === 'error') {
        errorMsg.classList.add('show');
        errorMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// ============================================
// FORM SUBMISSION HANDLERS
// ============================================

/**
 * Submit to Google Forms
 */
async function submitToGoogleForms(formData) {
    const url = `https://docs.google.com/forms/d/e/${GOOGLE_FORMS_CONFIG.formId}/formResponse`;

    const body = new URLSearchParams({
        [GOOGLE_FORMS_CONFIG.entryIds.email]: formData.email,
        [GOOGLE_FORMS_CONFIG.entryIds.currentTool]: formData.currentTool || '',
        [GOOGLE_FORMS_CONFIG.entryIds.trainingStyle]: formData.trainingStyle || '',
        [GOOGLE_FORMS_CONFIG.entryIds.frustration]: formData.frustration || ''
    });

    try {
        // Google Forms returns CORS error even on success, so we use fetch with no-cors mode
        // This means we can't read the response, but the submission still works
        await fetch(url, {
            method: 'POST',
            mode: 'no-cors',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: body.toString()
        });

        // If we get here without throwing, assume success
        return { success: true };
    } catch (error) {
        console.error('Google Forms submission error:', error);
        return { success: false, error: error.message };
    }
}

/**
 * Submit to Formspree
 */
async function submitToFormspree(formData) {
    const url = `https://formspree.io/f/${FORMSPREE_CONFIG.formId}`;

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        if (response.ok) {
            return { success: true };
        } else {
            return { success: false, error: 'Submission failed' };
        }
    } catch (error) {
        console.error('Formspree submission error:', error);
        return { success: false, error: error.message };
    }
}

/**
 * Submit to Mailchimp
 */
async function submitToMailchimp(formData) {
    // Mailchimp embedded forms use a specific format
    // This is a simplified version - adjust based on your Mailchimp setup
    const url = MAILCHIMP_CONFIG.actionUrl;

    try {
        const response = await fetch(url, {
            method: 'POST',
            mode: 'no-cors',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: new URLSearchParams({
                EMAIL: formData.email,
                // Add other Mailchimp fields as needed
            }).toString()
        });

        return { success: true };
    } catch (error) {
        console.error('Mailchimp submission error:', error);
        return { success: false, error: error.message };
    }
}

/**
 * Main form submission handler
 */
async function handleFormSubmit(formData) {
    if (GOOGLE_FORMS_CONFIG.enabled) {
        return await submitToGoogleForms(formData);
    } else if (FORMSPREE_CONFIG.enabled) {
        return await submitToFormspree(formData);
    } else if (MAILCHIMP_CONFIG.enabled) {
        return await submitToMailchimp(formData);
    } else {
        console.error('No form provider configured');
        return { success: false, error: 'Form provider not configured' };
    }
}

// ============================================
// FORM EVENT LISTENERS
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('waitlist-form');
    const submitBtn = document.getElementById('submit-btn');

    if (!form || !submitBtn) {
        console.error('Form elements not found');
        return;
    }

    // Form submission
    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        // Get form data
        const email = document.getElementById('email').value.trim();
        const currentTool = document.getElementById('current-tool').value;
        const trainingStyle = document.getElementById('training-style').value;
        const frustration = document.getElementById('frustration').value.trim();

        // Validate email
        if (!isValidEmail(email)) {
            alert('Please enter a valid email address');
            return;
        }

        // Track submission attempt
        trackEvent(ANALYTICS_CONFIG.events.submit, {
            currentTool: currentTool || 'not_specified',
            trainingStyle: trainingStyle || 'not_specified'
        });

        // Update button state
        setButtonState(submitBtn, 'loading');

        // Prepare form data
        const formData = {
            email,
            currentTool,
            trainingStyle,
            frustration
        };

        // Submit form
        const result = await handleFormSubmit(formData);

        if (result.success) {
            // Success
            setButtonState(submitBtn, 'success');
            showMessage('success');
            trackEvent(ANALYTICS_CONFIG.events.success, {
                currentTool: currentTool || 'not_specified',
                trainingStyle: trainingStyle || 'not_specified'
            });

            // Reset form after delay
            setTimeout(() => {
                form.reset();
            }, 1000);
        } else {
            // Error
            setButtonState(submitBtn, 'error');
            showMessage('error');
            trackEvent(ANALYTICS_CONFIG.events.error, {
                error: result.error || 'unknown'
            });

            // Reset button state after 3 seconds
            setTimeout(() => {
                setButtonState(submitBtn, 'reset');
            }, 3000);
        }
    });

    // Email input validation on blur
    const emailInput = document.getElementById('email');
    emailInput.addEventListener('blur', function() {
        const email = this.value.trim();
        if (email && !isValidEmail(email)) {
            this.setCustomValidity('Please enter a valid email address');
            this.reportValidity();
        } else {
            this.setCustomValidity('');
        }
    });

    // Clear validation on input
    emailInput.addEventListener('input', function() {
        this.setCustomValidity('');
    });
});

// ============================================
// FAQ INTERACTION TRACKING
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        item.addEventListener('toggle', function() {
            if (this.open) {
                const question = this.querySelector('.faq-question').textContent;
                trackEvent(ANALYTICS_CONFIG.events.faqOpen, {
                    question: question.substring(0, 50) // Limit length
                });
            }
        });
    });
});

// ============================================
// SMOOTH SCROLL FOR CTA LINKS
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const ctaLinks = document.querySelectorAll('a[href="#waitlist-form"]');

    ctaLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const form = document.getElementById('waitlist-form');
            if (form) {
                form.scrollIntoView({ behavior: 'smooth', block: 'center' });
                // Focus email input for accessibility
                setTimeout(() => {
                    document.getElementById('email').focus();
                }, 500);
            }
        });
    });
});

// ============================================
// PREFLIGHT CHECKS (Development)
// ============================================

if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    console.log('🚀 LiftOS Landing Page - Development Mode');
    console.log('📋 Configuration Check:');

    if (GOOGLE_FORMS_CONFIG.enabled) {
        console.log('✓ Google Forms enabled');
        if (GOOGLE_FORMS_CONFIG.formId === 'YOUR_GOOGLE_FORM_ID') {
            console.warn('⚠️  Google Forms ID not configured - update GOOGLE_FORMS_CONFIG in script.js');
        }
    } else if (FORMSPREE_CONFIG.enabled) {
        console.log('✓ Formspree enabled');
        if (FORMSPREE_CONFIG.formId === 'YOUR_FORMSPREE_ID') {
            console.warn('⚠️  Formspree ID not configured');
        }
    } else if (MAILCHIMP_CONFIG.enabled) {
        console.log('✓ Mailchimp enabled');
    } else {
        console.error('❌ No form provider enabled - update configuration in script.js');
    }

    if (ANALYTICS_CONFIG.enabled && !window.plausible) {
        console.warn('⚠️  Analytics enabled but Plausible script not loaded');
    }
}
