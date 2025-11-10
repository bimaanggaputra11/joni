// API Handler untuk Replicate
class ReplicateAPI {
    constructor(apiToken) {
        this.apiToken = apiToken;
        this.baseURL = 'https://api.replicate.com/v1';
    }

    /**
     * Upload gambar ke Replicate dan convert ke base64 URL
     */
    async uploadImage(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => {
                resolve(reader.result);
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }

    /**
     * Membuat prediction di Replicate
     */
    async createPrediction(imageBase64) {
        try {
            console.log('Creating prediction...');
            
            const response = await fetch(`${this.baseURL}/predictions`, {
                method: 'POST',
                headers: {
                    'Authorization': `Token ${this.apiToken}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    version: CONFIG.MODEL_VERSION,
                    input: {
                        image: imageBase64,
                        prompt: CONFIG.ANIME_PROMPT,
                        negative_prompt: CONFIG.NEGATIVE_PROMPT,
                        num_inference_steps: CONFIG.SETTINGS.num_inference_steps,
                        guidance_scale: CONFIG.SETTINGS.guidance_scale,
                    }
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.detail || 'Failed to create prediction');
            }

            const prediction = await response.json();
            console.log('Prediction created:', prediction.id);
            return prediction;
        } catch (error) {
            console.error('Error creating prediction:', error);
            throw error;
        }
    }

    /**
     * Mengecek status prediction
     */
    async getPrediction(predictionId) {
        try {
            const response = await fetch(`${this.baseURL}/predictions/${predictionId}`, {
                headers: {
                    'Authorization': `Token ${this.apiToken}`,
                }
            });

            if (!response.ok) {
                throw new Error('Failed to get prediction status');
            }

            return await response.json();
        } catch (error) {
            console.error('Error getting prediction:', error);
            throw error;
        }
    }

    /**
     * Menunggu hingga prediction selesai (polling)
     */
    async waitForPrediction(predictionId, maxAttempts = 60) {
        let attempts = 0;
        
        while (attempts < maxAttempts) {
            const prediction = await this.getPrediction(predictionId);
            console.log(`Status: ${prediction.status} (attempt ${attempts + 1}/${maxAttempts})`);

            if (prediction.status === 'succeeded') {
                console.log('Prediction succeeded!');
                return prediction;
            }

            if (prediction.status === 'failed') {
                throw new Error(prediction.error || 'Prediction failed');
            }

            if (prediction.status === 'canceled') {
                throw new Error('Prediction was canceled');
            }

            // Tunggu 2 detik sebelum cek lagi
            await new Promise(resolve => setTimeout(resolve, 2000));
            attempts++;
        }

        throw new Error('Prediction timeout - took too long to complete');
    }

    /**
     * Main method untuk generate anime image
     */
    async generateAnime(imageFile) {
        try {
            // Step 1: Upload image
            console.log('Step 1: Uploading image...');
            const imageBase64 = await this.uploadImage(imageFile);

            // Step 2: Create prediction
            console.log('Step 2: Creating prediction...');
            const prediction = await this.createPrediction(imageBase64);

            // Step 3: Wait for result
            console.log('Step 3: Waiting for result...');
            const result = await this.waitForPrediction(prediction.id);

            // Step 4: Return output URL
            if (result.output && result.output.length > 0) {
                return {
                    success: true,
                    imageUrl: Array.isArray(result.output) ? result.output[0] : result.output,
                    predictionId: result.id
                };
            } else {
                throw new Error('No output generated');
            }
        } catch (error) {
            console.error('Error in generateAnime:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    /**
     * Validasi API token
     */
    validateToken() {
        if (!this.apiToken || this.apiToken === 'r8_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx') {
            return false;
        }
        return true;
    }
}

// Inisialisasi API
let replicateAPI;

function initializeAPI() {
    if (!CONFIG.REPLICATE_API_TOKEN || CONFIG.REPLICATE_API_TOKEN === 'r8_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx') {
        console.error('❌ API Token tidak valid!');
        console.error('Silakan ganti REPLICATE_API_TOKEN di file config.js');
        return null;
    }
    
    replicateAPI = new ReplicateAPI(CONFIG.REPLICATE_API_TOKEN);
    console.log('✅ Replicate API initialized');
    return replicateAPI;
}

// Auto-initialize saat page load
document.addEventListener('DOMContentLoaded', () => {
    initializeAPI();
});