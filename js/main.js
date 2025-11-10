// State management
let uploadedFile = null;
let uploadedImageURL = null;
let resultImageURL = null;

// DOM Elements
const uploadBox = document.getElementById('uploadBox');
const fileInput = document.getElementById('fileInput');
const uploadSection = document.getElementById('uploadSection');
const previewSection = document.getElementById('previewSection');
const loadingSection = document.getElementById('loadingSection');
const resultSection = document.getElementById('resultSection');
const errorSection = document.getElementById('errorSection');
const previewImage = document.getElementById('previewImage');
const generateBtn = document.getElementById('generateBtn');

// Initialize drag and drop
function initializeDragAndDrop() {
    uploadBox.addEventListener('click', () => {
        fileInput.click();
    });

    uploadBox.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadBox.classList.add('dragover');
    });

    uploadBox.addEventListener('dragleave', () => {
        uploadBox.classList.remove('dragover');
    });

    uploadBox.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadBox.classList.remove('dragover');
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFileSelect(files[0]);
        }
    });

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFileSelect(e.target.files[0]);
        }
    });
}

// Handle file selection
function handleFileSelect(file) {
    // Validasi file
    if (!file.type.startsWith('image/')) {
        showError('Please upload an image file (JPG, PNG, etc.)');
        return;
    }

    // Validasi ukuran file (max 10MB)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
        showError('Image size must be less than 10MB');
        return;
    }

    uploadedFile = file;
    uploadedImageURL = URL.createObjectURL(file);

    // Show preview
    showPreview();
}

// Show preview section
function showPreview() {
    previewImage.src = uploadedImageURL;
    uploadSection.querySelector('.upload-box').style.display = 'none';
    previewSection.style.display = 'block';
    hideError();
}

// Change image
function changeImage() {
    fileInput.click();
}

// Generate anime version
async function generateAnime() {
    // Validasi API token
    if (!replicateAPI || !replicateAPI.validateToken()) {
        showError('API Token tidak valid! Silakan ganti token di file config.js');
        return;
    }

    if (!uploadedFile) {
        showError('Please upload an image first');
        return;
    }

    // Show loading
    showLoading();

    try {
        // Call Replicate API
        const result = await replicateAPI.generateAnime(uploadedFile);

        if (result.success) {
            resultImageURL = result.imageUrl;
            showResult();
        } else {
            showError(result.error || 'Failed to generate anime image');
        }
    } catch (error) {
        console.error('Error:', error);
        showError(error.message || 'An unexpected error occurred');
    }
}

// Show loading state
function showLoading() {
    uploadSection.style.display = 'none';
    loadingSection.style.display = 'block';
    resultSection.style.display = 'none';
    errorSection.style.display = 'none';
}

// Show result
function showResult() {
    loadingSection.style.display = 'none';
    resultSection.style.display = 'block';
    
    document.getElementById('originalImage').src = uploadedImageURL;
    document.getElementById('resultImage').src = resultImageURL;
}

// Show error
function showError(message) {
    uploadSection.style.display = 'none';
    loadingSection.style.display = 'none';
    resultSection.style.display = 'none';
    errorSection.style.display = 'block';
    
    document.getElementById('errorMessage').textContent = message;
}

// Hide error
function hideError() {
    errorSection.style.display = 'none';
}

// Download result image
async function downloadImage() {
    if (!resultImageURL) return;

    try {
        // Fetch the image
        const response = await fetch(resultImageURL);
        const blob = await response.blob();
        
        // Create download link
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `anime-generated-${Date.now()}.png`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
    } catch (error) {
        console.error('Error downloading image:', error);
        alert('Failed to download image. Please try right-clicking and "Save image as..."');
    }
}

// Reset app to initial state
function resetApp() {
    // Clear state
    uploadedFile = null;
    if (uploadedImageURL) {
        URL.revokeObjectURL(uploadedImageURL);
    }
    uploadedImageURL = null;
    resultImageURL = null;

    // Reset file input
    fileInput.value = '';

    // Show upload section
    uploadSection.querySelector('.upload-box').style.display = 'block';
    previewSection.style.display = 'none';
    loadingSection.style.display = 'none';
    resultSection.style.display = 'none';
    errorSection.style.display = 'none';
    uploadSection.style.display = 'block';
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    initializeDragAndDrop();
    console.log('✅ App initialized');
    
    // Check API token on load
    setTimeout(() => {
        if (!replicateAPI || !replicateAPI.validateToken()) {
            console.warn('⚠️ WARNING: API Token belum diatur!');
            console.warn('1. Buka https://replicate.com/account/api-tokens');
            console.warn('2. Copy API token Anda');
            console.warn('3. Paste ke file js/config.js pada REPLICATE_API_TOKEN');
        }
    }, 1000);
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (uploadedImageURL) {
        URL.revokeObjectURL(uploadedImageURL);
    }
});