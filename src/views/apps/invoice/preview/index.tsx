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

  import jsPDF from 'jspdf';

  interface CartItem {
    productId: string;
    orderQuantity: number;
    productWidth: number;   // in inches
    productHeight: number;  // in inches
  }

  interface InvoiceData {
    cart: CartItem[];
    image?: {
      url: string;
    };
  }

  const handleImageClick = (invoiceData: InvoiceData | null) => {
    if (!invoiceData?.image?.url || !invoiceData.cart.length) return;

    const downloadPdf = (
      productId: string,
      imageUrl: string,
      quantity: number,
      widthInch: number,
      heightInch: number,
    ) => {
      // ────────────────────────────────────────────────
      // Decide shape and size
      // ────────────────────────────────────────────────
      const isCircle = productId === "6974944e83d7aef335ca0ccd";
      const isSquare = productId === "697494d183d7aef335ca0ccf";

      // Use the **smaller** dimension as base size so image fits nicely
      // (prevents distortion or overflow in non-square shapes)
      const baseSizeInch = Math.min(widthInch, heightInch);

      console.log(`Product ${productId} → ${isCircle ? 'circle' : isSquare ? 'square' : 'unknown'}`);
      console.log(`Using size: ${baseSizeInch.toFixed(3)} in`);

      const margin = 0.65;          // inches
      const gap = 0.15;             // space between items
      const pageWidth = 8.5;        // letter size
      const pageHeight = 11;

      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'in',
        format: [pageWidth, pageHeight],
      });

      const img = new Image();
      img.crossOrigin = 'Anonymous';

      img.onload = () => {
        let x = margin;
        let y = margin;

        for (let i = 0; i < quantity; i++) {
          // ─── Check if we need to go to next row ───────────────────────
          if (x + baseSizeInch > pageWidth - margin) {
            x = margin;
            y += baseSizeInch + gap;
          }

          // ─── Check if we need a new page ──────────────────────────────
          if (y + baseSizeInch > pageHeight - margin) {
            doc.addPage();
            y = margin;
            x = margin;
          }

          const centerX = x + baseSizeInch / 2;
          const centerY = y + baseSizeInch / 2;

          // ─── Draw shape outline ───────────────────────────────────────
          doc.setLineWidth(0.01);

          if (isCircle) {
            doc.circle(centerX, centerY, baseSizeInch / 2, 'S'); // 'S' = stroke
          } else if (isSquare) {
            // rect(x, y, width, height, style)
            doc.rect(x, y, baseSizeInch, baseSizeInch, 'S');
          }
          // else → no border, or you can add default behavior

          // ─── Place image centered inside the shape ───────────────────
          const imgX = centerX - widthInch / 2;
          const imgY = centerY - heightInch / 2;

          doc.addImage(
            img,
            'JPEG',           // or 'PNG' if needed
            imgX,
            imgY,
            widthInch,        // ← original requested size
            heightInch
          );

          // Move to next position
          x += baseSizeInch + gap;
        }

        doc.save(`stickers-${productId.slice(-6)}.pdf`);
      };

      img.src = imageUrl;
    };

    // Call for each cart item (they may have different shapes/sizes)
    invoiceData.cart.forEach((item) => {
      if (invoiceData.image?.url) {
        downloadPdf(
          item.productId,
          invoiceData.image.url,
          item.orderQuantity,
          item.productWidth,
          item.productHeight
        );
      }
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
