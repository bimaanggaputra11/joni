// ⚠️ PENTING: Ganti dengan API Token Anda dari Replicate
// Dapatkan di: https://replicate.com/account/api-tokens

const CONFIG = {
    // Masukkan API Token Replicate Anda di sini
    REPLICATE_API_TOKEN: 'r8_LxizjefqXBd65zRFNyv1rsLfM434yxA0iouvY', // GANTI INI!

    // Model Replicate untuk konversi anime
    // Model ini menggunakan img2img untuk mengubah foto menjadi anime
    MODEL_VERSION: 'tencentarc/gfpgan:9283608cc6b7be6b65a8e44983db012355fde4132009bf99d976b2f0896856a3',

    // Alternatif model lain yang bisa digunakan:
    // MODEL_VERSION: 'cjwbw/anything-v3-better-vae:09a5805203f4c12da649ec1923bb7729517ca25fcac790e640eaa9ed66573b65',

    // Prompt untuk style anime wanita
    ANIME_PROMPT: `masterpiece, best quality, ultra-detailed, 1girl, anime style, beautiful random anime girl, unique face, detailed eyes, long flowing hair, wearing stylish outfit with custom embroidered logo on chest, vibrant colors, dynamic pose, soft lighting, cinematic, studio quality, sharp focus, (random hairstyle:1.2), (random eye color:1.1), (random outfit style:1.3)`,

    // Negative prompt untuk menghindari hasil buruk
    NEGATIVE_PROMPT: `blurry, low quality, deformed, ugly, extra limbs, bad anatomy, child, male, old, text, watermark, logo on face, duplicate, fused fingers, poorly drawn hands, mutated, out of frame, lowres, (realistic:1.3), (photo:1.3), (3d:1.3)`,

    // Settings tambahan
    SETTINGS: {
        num_inference_steps: 50,
        guidance_scale: 7.5,
        strength: 0.75  // Seberapa kuat transformasi (0.5-1.0)
    }
};

// Validasi API Token
if (CONFIG.REPLICATE_API_TOKEN === 'r8_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx') {
    console.warn('⚠️ PERINGATAN: Silakan ganti REPLICATE_API_TOKEN dengan token asli Anda!');
    console.warn('Dapatkan token di: https://replicate.com/account/api-tokens');
}