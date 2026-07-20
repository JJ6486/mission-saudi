
import { createRoot } from 'react-dom/client';
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { MissionPdfTemplate } from '../components/pdf/MissionPdfTemplate';
import type { Mission } from '../types';

export const generateMissionPdf = async (
  mission: Mission,
  t: (key: string, options?: any) => string,
  language: string
): Promise<void> => {
  return new Promise((resolve, reject) => {
    try {
      // 1. Create a hidden container for the PDF content
      // We use fixed positioning way off-screen instead of display: none
      // because html2canvas cannot capture elements with display: none.
      const container = document.createElement('div');
      container.id = 'mission-pdf-container';
      container.className = 'fixed left-[-9999px] top-0 bg-white z-[-1]';
      document.body.appendChild(container);

      // 2. Render the React component into the container
      const root = createRoot(container);
      root.render(
        <MissionPdfTemplate mission={mission} t={t} language={language} />
      );

      // 3. Wait for the render to complete and fonts to load
      setTimeout(async () => {
        try {
          // Select the actual content div inside the container
          const targetElement = container.firstElementChild as HTMLElement;
          if (!targetElement) {
            throw new Error('PDF Template failed to render');
          }

          // 4. Smart Pagination: Insert spacers before elements that cross page boundaries
          // An A4 page at 800px width is exactly (297/210) * 800 = 1131.428px high.
          const PAGE_HEIGHT_PX = 1131.43;
          
          const avoidElements = targetElement.querySelectorAll('.page-break-inside-avoid');
          let currentBoundary = PAGE_HEIGHT_PX;
          
          // Note: we must convert NodeList to Array to iterate safely while modifying the DOM
          Array.from(avoidElements).forEach((el) => {
            const htmlEl = el as HTMLElement;
            // Use getBoundingClientRect to get accurate position relative to the container
            const containerRect = targetElement.getBoundingClientRect();
            const elRect = htmlEl.getBoundingClientRect();
            
            const top = elRect.top - containerRect.top;
            const height = elRect.height;
            const bottom = top + height;
            
            // If the element crosses the current boundary, push it down
            if (top < currentBoundary && bottom > currentBoundary) {
              const spacerHeight = currentBoundary - top;
              const spacer = document.createElement('div');
              spacer.style.height = `${spacerHeight}px`;
              // Add a tiny bit of negative margin to ensure it triggers perfectly on the line
              spacer.style.marginBottom = "1px";
              htmlEl.parentNode?.insertBefore(spacer, htmlEl);
              
              // Update boundary to the next page
              currentBoundary += PAGE_HEIGHT_PX;
            } else if (bottom > currentBoundary) {
              // If it's completely past the current boundary, just update the boundary counter
              currentBoundary = Math.ceil(bottom / PAGE_HEIGHT_PX) * PAGE_HEIGHT_PX;
            }
          });

          // Wait a tick for the browser to recalculate layout after inserting spacers
          await new Promise(r => setTimeout(r, 100));

          // 5. Capture with html-to-image at high resolution
          const imgData = await toPng(targetElement, {
            pixelRatio: 2,
            backgroundColor: '#ffffff',
            width: 800
          });

          // 6. Calculate A4 pagination for jsPDF
          const imgWidth = 210; // A4 width in mm
          const pageHeight = 297; // A4 height in mm
          
          const elementHeight = targetElement.offsetHeight;
          const imgHeight = (elementHeight * imgWidth) / 800;
          let heightLeft = imgHeight;

          const pdf = new jsPDF('p', 'mm', 'a4');
          let position = 0;

          // Add first page
          pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
          heightLeft -= pageHeight;

          // Add subsequent pages if the content overflows
          while (heightLeft > 0) {
            position -= pageHeight; // Shift the image up by exactly one page height
            pdf.addPage();
            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;
          }

          // 6. Download the PDF
          const filename = `${mission.id}-guide-${language}.pdf`;
          pdf.save(filename);

          resolve();
        } catch (err) {
          console.error('Error during canvas capture or PDF generation:', err);
          reject(err);
        } finally {
          // 7. Cleanup
          root.unmount();
          if (document.body.contains(container)) {
            document.body.removeChild(container);
          }
        }
      }, 500); // 500ms delay to ensure fonts and layout have settled
    } catch (err) {
      console.error('Error setting up PDF generation:', err);
      reject(err);
    }
  });
};
