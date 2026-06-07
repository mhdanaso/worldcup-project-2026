function fixFakePng(imgElement) {
  if (!imgElement) return;
  
  // Create a canvas
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  
  // Make sure image is loaded
  if (imgElement.complete && imgElement.naturalWidth > 0) {
    process();
  } else {
    imgElement.onload = process;
  }
  
  function process() {
    canvas.width = imgElement.naturalWidth;
    canvas.height = imgElement.naturalHeight;
    
    // Draw image to canvas
    ctx.drawImage(imgElement, 0, 0);
    
    // Get image data
    try {
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;
      
      // Loop through pixels
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        
        // Checkerboard is usually neutral dark greys.
        // We look for pixels where R,G,B are very close to each other, and relatively dark.
        // E.g., difference between max and min channel is small, and max channel is < 100
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        
        // Fake transparent PNG checkerboard colors are typically:
        // Light theme: #ccc and #fff (but this image is dark)
        // Dark theme: #111 to #444
        // The user screenshot shows a dark grey checkerboard.
        
        if (max < 80 && (max - min) < 15) {
           // It's a dark neutral grey (checkerboard)
           // Let's make it transparent
           data[i + 3] = 0; 
        }
      }
      
      ctx.putImageData(imageData, 0, 0);
      imgElement.src = canvas.toDataURL('image/png');
    } catch (e) {
      console.error("Could not process logo for transparency:", e);
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const heroLogo = document.querySelector('.hero-logo');
  const navLogo = document.querySelector('.nav-logo-img');
  
  // We need to set crossOrigin to anonymous if it's from another domain, 
  // but it's a file:// URL locally. Canvas might taint with file:// URLs.
  // If it taints, we can't getImageData. 
  // Let's try it anyway.
  if (heroLogo) fixFakePng(heroLogo);
  if (navLogo) fixFakePng(navLogo);
});
