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
      productId: string,
      imageUrl: string,
      numberOfDuplicates: number,
      imageWidthInch: number,
      imageHeightInch: number
      imageHeightInch: number
    ) => {

      const isCircle = productId === "6974944e83d7aef335ca0ccd";
      const isSquare = productId === "697494d183d7aef335ca0ccf";

      const margin = 0.65; // Define margin for top, bottom, left, and right
      const bleed = 0.125; // Bleed area on each side (1/8 inch is industry standard)

      // const customWidth = 794; // Set your custom width
      // const customHeight = 1123; // Set your custom height
      const doc = new JavascriptPDF({ orientation: 'portrait', unit: 'in', format: [8.5, 11] });
      const img = new Image();
      img.crossOrigin = 'Anonymous';
      img.onload = () => {
        const pageWidth = doc.internal.pageSize.getWidth() - 2 * margin;
        const pageHeight = doc.internal.pageSize.getHeight() - 2 * margin;
        const gap = 0.35; // Increased gap to accommodate bleed + cut lines

        let x = margin;
        let y = margin;

        if (isCircle) {
          for (let i = 0; i < numberOfDuplicates; i++) {
            const circleDiameter = imageHeightInch;
            const circleRadius = circleDiameter / 2;
            const imageSize = imageWidthInch;

            // ✅ FIX 1: Check x overflow BEFORE drawing, not after
            if (x + circleDiameter > pageWidth + margin) {
              x = margin; // Reset to left margin
              y += circleDiameter + gap;
            }

            // ✅ FIX 2: Use circleDiameter (not imgHeight) for page height check
            // ✅ FIX 3: Also reset x when adding a new page
            if (y + circleDiameter > pageHeight + margin) {
              doc.addPage();
              y = margin;
              x = margin; // ✅ FIX 3: Reset x on new page too
            }

            // Calculate circle center AFTER position is confirmed valid
            const circleCenterX = x + circleRadius;
            const circleCenterY = y + circleRadius;

          // Draw circle
          doc.setLineWidth(0.01);
          if (isCircle) {
            doc.circle(circleCenterX, circleCenterY, circleRadius, 'S');
          } else if (isSquare) {
            doc.rect(x, y, circleDiameter, circleDiameter, 'S');
          }

          // Center image inside circle
          const imageX = circleCenterX - imageSize / 2;
          const imageY = circleCenterY - imageSize / 2;
            doc.addImage(img, 'JPEG', imageX, imageY, imageSize, imageSize);

            // ✅ FIX 4: Advance x AFTER drawing (it was already correct here, kept clean)
            x += circleDiameter + gap;
          }
        }

        if (isSquare) {
          for (let i = 0; i < numberOfDuplicates; i++) {
            const imageSize = imageWidthInch;

            // Check x overflow BEFORE drawing
            if (x + imageWidthInch > pageWidth + margin) {
              x = margin;
              y += imageHeightInch + gap;
            }

            // Check y overflow and add new page if needed
            if (y + imageHeightInch > pageHeight + margin) {
              doc.addPage();
              y = margin;
              x = margin;
            }

            // 1. Draw outer bleed rectangle (light gray) - full size
            doc.setLineWidth(0.01);
            doc.rect(x, y, imageSize + bleed * 2, imageSize + bleed * 2, 'S');

            // 4. Add the image (full bleed size)
            doc.addImage(img, 'JPEG', x + bleed, y + bleed, imageSize, imageSize);

            x += imageWidthInch + gap;
          }
        }

        doc.save('image.pdf');
      };
      img.src = imageUrl;
    };

    invoiceData?.cart.map(item => {
      downloadPdf(item.productId, invoiceData.image!.url, item.orderQuantity, item.productWidth, item.productHeight);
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
  };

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
