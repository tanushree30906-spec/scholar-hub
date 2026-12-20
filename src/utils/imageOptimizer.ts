/**
 * Client-side image optimization for fast, low-data camera and photo uploads.
 * Resizes large smartphone/desktop photos (e.g. 12MP/4000px) down to an optimal
 * resolution (max 1200px) with JPEG compression, reducing payload size from 10MB+ down to ~200KB
 * while preserving crystal-clear text readability for equations and handwritten notes.
 */
export function optimizeImageBase64(
  dataUrl: string,
  maxWidth = 1200,
  maxHeight = 1200,
  quality = 0.85
): Promise<{ optimizedBase64: string; mimeType: string }> {
  return new Promise((resolve) => {
    // If SVG or tiny data, return as is
    if (dataUrl.startsWith('data:image/svg+xml')) {
      resolve({ optimizedBase64: dataUrl, mimeType: 'image/svg+xml' });
      return;
    }

    const img = new Image();
    img.onload = () => {
      let width = img.width;
      let height = img.height;

      // Scale down proportionally if larger than maximum limits
      if (width > maxWidth || height > maxHeight) {
        if (width / maxWidth > height / maxHeight) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        } else {
          width = Math.round((width * maxHeight) / height);
          height = maxHeight;
        }
      }

      const canvas = document.createElement('canvas');
      canvas.width = Math.max(width, 100);
      canvas.height = Math.max(height, 100);
      const ctx = canvas.getContext('2d');

      if (!ctx) {
        resolve({ optimizedBase64: dataUrl, mimeType: 'image/jpeg' });
        return;
      }

      // Draw with white background in case of transparent PNGs
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      const optimized = canvas.toDataURL('image/jpeg', quality);
      resolve({ optimizedBase64: optimized, mimeType: 'image/jpeg' });
    };

    img.onerror = () => {
      resolve({ optimizedBase64: dataUrl, mimeType: 'image/jpeg' });
    };

    img.src = dataUrl;
  });
}
