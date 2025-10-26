import html2canvas from 'html2canvas';

export const exportAsPng = async (element: HTMLElement, imageFileName: string) => {
  if (!element) {
    console.error("Export failed: element not found");
    return;
  }
  
  const canvas = await html2canvas(element, {
    backgroundColor: '#FFFFFF', // Match the app's background
    scale: 3, // Increase resolution for better quality
  });

  const image = canvas.toDataURL('image/png', 1.0);
  
  const link = document.createElement('a');
  link.href = image;
  link.download = `${imageFileName}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
