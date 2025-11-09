import html2canvas from 'html2canvas';

export const exportAsJpg = async (element: HTMLElement, imageFileName: string) => {
  if (!element) {
    console.error("Export failed: element not found");
    return;
  }
  
  const canvas = await html2canvas(element, {
    backgroundColor: '#FFFFFF', // Match the app's background
    scale: 2, // Use a reasonable scale for quality
  });

  const image = canvas.toDataURL('image/jpeg', 1.0);
  
  const link = document.createElement('a');
  link.href = image;
  link.download = `${imageFileName}.jpg`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
