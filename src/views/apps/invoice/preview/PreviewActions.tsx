// React Imports
import { useState } from 'react';

// Next Imports
import Link from 'next/link';
import { useParams } from 'next/navigation';

// MUI Imports
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';

// Type Imports
import type { Locale } from '@configs/i18n';
import type { Shipment } from '@/types/apps/shipmentTypes';

// Component Imports
import AddPaymentDrawer from '@views/apps/invoice/shared/AddPaymentDrawer';
import SendInvoiceDrawer from '@views/apps/invoice/shared/SendInvoiceDrawer';
import Loader from '@/components/Loader';

// Util Imports
import { getLocalizedUrl } from '@/utils/i18n';

const PreviewActions = ({
  id,
  shipmentData,
  onButtonClick,
  onImageClick,
  onFetchShipmentData
}: {
  id: string;
  shipmentData: Shipment | undefined;
  onButtonClick: () => void;
  onImageClick: () => void;
  onFetchShipmentData: () => void;
}) => {
  // Loading States
  const [isLoading1, setIsLoading1] = useState<boolean>(false);
  const [isLoading2, setIsLoading2] = useState<boolean>(false);
  const [isLoading3, setIsLoading3] = useState<boolean>(false);

  // States
  const [paymentDrawerOpen, setPaymentDrawerOpen] = useState(false);
  const [sendDrawerOpen, setSendDrawerOpen] = useState(false);

  // Hooks
  const { lang: locale } = useParams();

  const onDownloadLabel = (labelUrl: string, fileName = 'purchased-label.pdf') => {
    const link = document.createElement('a');
    link.href = labelUrl;
    link.target = "_blank";
    // link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const onPurchaseLabel = async (event: React.MouseEvent<HTMLButtonElement>) => {
    const labelFormat = (event.currentTarget as HTMLButtonElement).getAttribute('data-format') || null;
    switch (labelFormat) {
      case 'png':
        setIsLoading1(true);
        break;
      case 'pdf':
        setIsLoading2(true);
        break;
      case 'zpl':
        setIsLoading3(true);
        break;
      default:
        return null;
    }
    try {
      let response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/shipments/${shipmentData?.easypost_shipment_id}/purchase/${shipmentData?.selected_rate?.rate_id}/?format=${labelFormat}`,
        {
          method: 'GET'
        }
      );
      if (!response.ok) throw new Error('Failed to purchase label');
      const apiResponse: any = await response.json();
      onDownloadLabel(apiResponse.data[`label_${labelFormat}_url`]);
      console.log('Label purchased:', apiResponse);
      onFetchShipmentData();
    } catch (err) {
      console.error('Purchase label failed:', err);
    } finally {
      setIsLoading1(false);
      setIsLoading2(false);
      setIsLoading3(false);
    }
  };

  return (
    <>
      <Card>
        <CardContent className='flex flex-col gap-4'>
          {/* <Button
            fullWidth
            variant='contained'
            className='capitalize'
            startIcon={<i className='tabler-send' />}
            onClick={() => setSendDrawerOpen(true)}
          >
            Send Invoice
          </Button> */}
          <Button
            fullWidth
            variant='contained'
            className='capitalize'
            startIcon={<i className='tabler-printer' />}
            onClick={onButtonClick}
          >
            Print Invoice
          </Button>
          <Button fullWidth color='success' variant='tonal' className='capitalize' onClick={onImageClick}>
            Download
          </Button>

          {shipmentData && (
            <>
              {shipmentData.label_png_url && (
                <Grid item xs={12}>
                  <div className='mt-3'>
                    <Grid item xs={12}>
                      <Button fullWidth color='warning' variant='tonal' className='capitalize'>
                        <a href={shipmentData.label_png_url} target='_blank' className='underline'>
                          {/* View Label ({shipmentData.label_format}) */}
                          View Label (PNG)
                        </a>
                      </Button>
                    </Grid>
                  </div>
                </Grid>
              )}

              {!shipmentData.label_png_url && (
                <Grid item xs={12}>
                  <div className='mt-3'>
                    <Grid item xs={12}>
                      <Button fullWidth color='info' variant='tonal' className='capitalize' data-format={"png"} onClick={onPurchaseLabel}>
                        <Loader loading={isLoading1}>Purchase Shipment</Loader>
                      </Button>
                    </Grid>
                  </div>
                </Grid>
              )}
            </>
          )}

          {shipmentData && (
            <>
              {shipmentData.label_png_url && shipmentData.label_pdf_url && (
                <Grid item xs={12}>
                  <div className='mt-3'>
                    <Grid item xs={12}>
                      <Button fullWidth color='warning' variant='tonal' className='capitalize'>
                        <a href={shipmentData.label_pdf_url} target='_blank' className='underline'>
                          {/* View Label ({shipmentData.label_format}) */}
                          View Label (PDF)
                        </a>
                      </Button>
                    </Grid>
                  </div>
                </Grid>
              )}

              {shipmentData.label_png_url && !shipmentData.label_pdf_url && (
                <Grid item xs={12}>
                  <div className='mt-3'>
                    <Grid item xs={12}>
                      <Button fullWidth color='info' variant='tonal' className='capitalize' data-format={"pdf"} onClick={onPurchaseLabel}>
                        <Loader loading={isLoading2}>Download Label (PDF)</Loader>
                      </Button>
                    </Grid>
                  </div>
                </Grid>
              )}
            </>
          )}

          {shipmentData && (
            <>
              {shipmentData.label_png_url && shipmentData.label_zpl_url && (
                <Grid item xs={12}>
                  <div className='mt-3'>
                    <Grid item xs={12}>
                      <Button fullWidth color='warning' variant='tonal' className='capitalize'>
                        <a href={shipmentData.label_zpl_url} target='_blank' className='underline'>
                          {/* View Label ({shipmentData.label_format}) */}
                          View Label (ZPL)
                        </a>
                      </Button>
                    </Grid>
                  </div>
                </Grid>
              )}

              {shipmentData.label_png_url && !shipmentData.label_zpl_url && (
                <Grid item xs={12}>
                  <div className='mt-3'>
                    <Grid item xs={12}>
                      <Button fullWidth color='info' variant='tonal' className='capitalize' data-format={"zpl"} onClick={onPurchaseLabel}>
                        <Loader loading={isLoading3}>Download Label (ZPL)</Loader>
                      </Button>
                    </Grid>
                  </div>
                </Grid>
              )}
            </>
          )}

          {/* <div className='flex items-center gap-4'>
            <Button fullWidth color='secondary' variant='tonal' className='capitalize' onClick={onButtonClick}>
              Print
            </Button>
            <Button
              fullWidth
              component={Link}
              color='secondary'
              variant='tonal'
              className='capitalize'
              href={getLocalizedUrl(`/apps/invoice/edit/${id}`, locale as Locale)}
            >
              Edit
            </Button>
          </div> */}
          {/* <Button
            fullWidth
            color='success'
            variant='contained'
            className='capitalize'
            onClick={() => setPaymentDrawerOpen(true)}
            startIcon={<i className='tabler-currency-dollar' />}
          >
            Add Payment
          </Button> */}
        </CardContent>
      </Card>
      <AddPaymentDrawer open={paymentDrawerOpen} handleClose={() => setPaymentDrawerOpen(false)} />
      <SendInvoiceDrawer open={sendDrawerOpen} handleClose={() => setSendDrawerOpen(false)} />
    </>
  );
};

export default PreviewActions;
