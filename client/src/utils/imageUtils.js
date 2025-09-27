// Image validation and handling utilities

export const validateImageURL = (url) => {
  if (!url) return false;
  
  // Check if it's a valid URL
  try {
    new URL(url);
  } catch {
    return false;
  }
  
  // Check if it's an image URL
  const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'];
  const hasImageExtension = imageExtensions.some(ext => 
    url.toLowerCase().includes(ext)
  );
  
  return hasImageExtension;
};

export const testImageLoad = (url) => {
  return new Promise((resolve) => {
    if (!url) {
      resolve(false);
      return;
    }
    
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url;
  });
};

export const getImageFallback = (originalUrl, fallbackUrl) => {
  if (!originalUrl) return fallbackUrl;
  
  // If it's a base64 data URL, use fallback
  if (originalUrl.startsWith('data:image')) {
    return fallbackUrl;
  }
  
  return originalUrl;
};

export const handleImageError = (event, fallbackUrl) => {
  console.log("Image failed to load:", event.target.src);
  event.target.src = fallbackUrl;
  event.target.onerror = null; // Prevent infinite loop
}; 