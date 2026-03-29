export const printElement = (elementId: string, title?: string) => {
  const printWindow = window.open('', '_blank');
  const element = document.getElementById(elementId);
  
  if (!printWindow || !element) {
    console.error('Could not open print window or find element');
    return;
  }

  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>${title || 'Print'}</title>
        <style>
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
            margin: 0;
            padding: 20px;
            background: white;
            color: #333;
            line-height: 1.5;
          }
          
          .no-print {
            display: none !important;
          }
          
          table {
            width: 100%;
            border-collapse: collapse;
            margin: 1rem 0;
          }
          
          table th,
          table td {
            padding: 0.75rem;
            text-align: left;
            border: 1px solid #ddd;
          }
          
          table th {
            background: #f8f9fa;
            font-weight: 600;
          }
          
          .text-center {
            text-align: center;
          }
          
          .text-right {
            text-align: right;
          }
          
          .font-bold {
            font-weight: 600;
          }
          
          @media print {
            body {
              margin: 0;
              padding: 0;
            }

            .no-print {
              display: none !important;
            }

            @page {
              margin: 1cm;
              size: A4;
            }

            /* Page break styles */
            [style*="pageBreakAfter: always"] {
              page-break-after: always;
            }

            /* Ensure receipt copies don't break in the middle */
            .receipt-copy {
              page-break-inside: avoid;
              page-break-before: auto;
            }
          }
        </style>
      </head>
      <body>
        ${element.innerHTML}
      </body>
    </html>
  `);
  
  printWindow.document.close();
  printWindow.focus();
  
  // Wait for content to load before printing
  setTimeout(() => {
    printWindow.print();
    printWindow.close();
  }, 250);
};
