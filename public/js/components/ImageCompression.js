// ════════════════════════════════════════════════════════════════
// Image Compression Utility
// ════════════════════════════════════════════════════════════════

const ImageCompression = {
  // Compress image file
  async compress(file, options = {}) {
    const {
      maxWidth = 1920,
      maxHeight = 1080,
      quality = 0.8,
      maxSizeMB = 2
    } = options;
    
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = (e) => {
        const img = new Image();
        
        img.onload = async () => {
          try {
            const compressed = await this.compressImage(img, maxWidth, maxHeight, quality);
            
            // Check if compression helped
            if (compressed.size < file.size && compressed.size < maxSizeMB * 1024 * 1024) {
              resolve(compressed);
            } else if (file.size < maxSizeMB * 1024 * 1024) {
              // Original is already small enough
              resolve(file);
            } else {
              // Try with lower quality
              const moreCompressed = await this.compressImage(img, maxWidth, maxHeight, quality * 0.7);
              resolve(moreCompressed);
            }
          } catch (error) {
            reject(error);
          }
        };
        
        img.onerror = reject;
        img.src = e.target.result;
      };
      
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  },
  
  // Compress image element
  compressImage(img, maxWidth, maxHeight, quality) {
    let width = img.width;
    let height = img.height;
    
    // Calculate new dimensions
    if (width > maxWidth || height > maxHeight) {
      const ratio = Math.min(maxWidth / width, maxHeight / height);
      width = width * ratio;
      height = height * ratio;
    }
    
    // Create canvas
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, width, height);
    
    // Convert to blob
    return new Promise((resolve) => {
      canvas.toBlob(
        (blob) => {
          resolve(new File([blob], 'compressed.jpg', { type: 'image/jpeg' }));
        },
        'image/jpeg',
        quality
      );
    });
  }
};
