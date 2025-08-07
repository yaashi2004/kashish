import * as pdfjsLib from 'pdfjs-dist';

// Set up PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

export interface ConvertedImage {
  file: File;
  dataUrl: string;
}

export async function convertPdfToImage(pdfFile: File): Promise<ConvertedImage | null> {
  try {
    const arrayBuffer = await pdfFile.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    
    // Get the first page
    const page = await pdf.getPage(1);
    const viewport = page.getViewport({ scale: 1.5 });
    
    // Create canvas
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    if (!context) return null;
    
    canvas.height = viewport.height;
    canvas.width = viewport.width;
    
    // Render PDF page to canvas
    await page.render({
      canvasContext: context,
      viewport: viewport
    }).promise;
    
    // Convert canvas to blob
    return new Promise((resolve) => {
      canvas.toBlob((blob) => {
        if (!blob) {
          resolve(null);
          return;
        }
        
        const file = new File([blob], `${pdfFile.name.replace('.pdf', '')}.png`, {
          type: 'image/png'
        });
        
        const dataUrl = canvas.toDataURL('image/png');
        
        resolve({
          file,
          dataUrl
        });
      }, 'image/png');
    });
  } catch (error) {
    console.error('Error converting PDF to image:', error);
    return null;
  }
} 