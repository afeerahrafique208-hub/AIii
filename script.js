// API endpoint - Vercel serverless function
const API_URL = '/api/convert';

// DOM elements
const aiInput = document.getElementById('ai-input');
const humanOutput = document.getElementById('human-output');
const convertBtn = document.getElementById('convert-btn');
const copyBtn = document.getElementById('copy-btn');
const clearBtn = document.getElementById('clear-btn');
const charCount = document.getElementById('char-count');
const btnText = document.getElementById('btn-text');
const loadingSpinner = document.getElementById('loading-spinner');

// Character counter
aiInput.addEventListener('input', () => {
    const count = aiInput.value.length;
    charCount.textContent = count.toLocaleString();
});

// Clear button
clearBtn.addEventListener('click', () => {
    aiInput.value = '';
    humanOutput.value = '';
    charCount.textContent = '0';
    aiInput.focus();
});

// Copy to clipboard
copyBtn.addEventListener('click', async () => {
    const text = humanOutput.value;
    if (!text) {
        showNotification('No text to copy!', 'error');
        return;
    }

    try {
        await navigator.clipboard.writeText(text);
        showNotification('Text copied to clipboard!', 'success');
    } catch (err) {
        // Fallback for older browsers
        humanOutput.select();
        document.execCommand('copy');
        showNotification('Text copied to clipboard!', 'success');
    }
});

// Convert button
convertBtn.addEventListener('click', async () => {
    const inputText = aiInput.value.trim();
    
    if (!inputText) {
        showNotification('Please enter some text to convert!', 'error');
        return;
    }

    // Show loading state
    setLoadingState(true);

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ text: inputText }),
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.error || `Server error: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.error) {
            throw new Error(data.error);
        }

        humanOutput.value = data.humanized_text || data.text || 'Conversion completed.';
        showNotification('Text converted successfully!', 'success');
    } catch (error) {
        console.error('Conversion error:', error);
        humanOutput.value = '';
        showNotification(
            error.message || 'Failed to convert text. Please try again.',
            'error'
        );
    } finally {
        setLoadingState(false);
    }
});

// Set loading state
function setLoadingState(isLoading) {
    convertBtn.disabled = isLoading;
    if (isLoading) {
        btnText.textContent = 'Converting...';
        loadingSpinner.classList.remove('hidden');
    } else {
        btnText.textContent = 'Convert to Human Text';
        loadingSpinner.classList.add('hidden');
    }
}

// Show notification (simple alert for now, can be enhanced with toast library)
function showNotification(message, type) {
    // Create a simple notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background-color: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
