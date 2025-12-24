'use client';

// MUI Imports
import Grid from '@mui/material/Grid';

// Component Imports
import PreviewActions from './PreviewActions';
import PreviewCard from './PreviewCard';

// Type Imports
import type { Shipment } from '@/types/apps/shipmentTypes';

import { useGetSingleOrderQuery } from '@/redux-store/services/order';
import { useQueryErrorHandler } from '@/hooks/useQueryErrorHandler';
import { useEffect, useState } from 'react';
import JavascriptPDF from 'jspdf';

const Preview = ({ id }: { id: string }) => {
  const { data: invoiceData, error: invoiceDataError } = useGetSingleOrderQuery(id);
  const { handleQueryError } = useQueryErrorHandler();

  const [shipment, setShipment] = useState<Shipment | undefined>(undefined);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Handle Print Button Click
  const handleButtonClick = () => {
    window.print();
  };

  const handleImageClick = () => {
    const downloadPdf = (
      imageUrl: string,
      numberOfDuplicates: number,
      imageWidthInch: number,
      imageHeightInch: number
    ) => {
      const margin = 0.65; // Define margin for top, bottom, left, and right
      const customWidth = 794; // Set your custom width
      const customHeight = 1123; // Set your custom height
      const doc = new JavascriptPDF({ orientation: 'portrait', unit: 'in', format: [8.5, 11] });
      const img = new Image();
      img.crossOrigin = 'Anonymous';
      img.onload = () => {
        const imgHeight = (img.height * imageWidthInch) / img.width;
        const pageWidth = doc.internal.pageSize.getWidth() - 2 * margin; // Adjust for left and right margins
        const pageHeight = doc.internal.pageSize.getHeight() - 2 * margin; // Adjust for top and bottom margins
        let x = margin; // Start x position with left margin
        let y = margin; // Start y position with top margin
        const gap = 0.15; // Gap between images
        // Add the image dynamically based on the number of duplicates
        for (let i = 0; i < numberOfDuplicates; i++) {
          // If the current x position plus image width exceeds page width, move to the next line
          if (x + imageWidthInch > pageWidth + margin) {
            x = margin; // Reset x position to left margin
            y += imgHeight + gap; // Move down to the next line with gap
          }
          // If the current y position plus image height exceeds page height, add a new page
          if (y + imgHeight > pageHeight + margin) {
            doc.addPage(); // Add a new page
            y = margin; // Reset y position for the new page
          }
          doc.addImage(img, 'JPEG', x, y, imageWidthInch, imageHeightInch);
          x += imageWidthInch + gap; // Move x position for the next image with gap
        }
        doc.save('image.pdf');
      };
      img.src = imageUrl;
    };

    invoiceData?.cart.map(item => {
      downloadPdf(invoiceData.image!.url, item.orderQuantity, item.productWidth, item.productHeight);
    });
  };

  const handleFetchShipmentData = async () => {
    setIsLoading(true);
    try {
      let apiResponse: any = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/shipments/${invoiceData!._id}`);
      apiResponse = await apiResponse.json();
      setShipment(apiResponse.data);
    } catch (err) {
      console.error('Failed to fetch shipments:', err);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    if (!invoiceData) return;
    handleFetchShipmentData();
  }, [invoiceData]);

  useEffect(() => {
    if (!invoiceDataError) return;
    handleQueryError(invoiceDataError);
  }, [invoiceDataError]);

  return (
    <Grid container spacing={6}>
      <Grid item xs={12} md={9}>
        <PreviewCard invoiceData={invoiceData} shipmentData={shipment} onImageClick={() => { }} />
      </Grid>
      <Grid item xs={12} md={3}>
        <PreviewActions
          id={id}
          shipmentData={shipment}
          onFetchShipmentData={handleFetchShipmentData}
          onButtonClick={handleButtonClick}
          onImageClick={handleImageClick}
        />
      </Grid>
    </Grid>
  );
};

export default Preview;
