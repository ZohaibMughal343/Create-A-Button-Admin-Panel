"use client";

// MUI Imports
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Divider from '@mui/material/Divider';

// Type Imports
import type { InvoiceType } from '@/types/apps/invoiceTypes';

// Component Imports
import Logo from '@components/layout/shared/Logo';

// Style Imports
import tableStyles from '@core/styles/table.module.css';
import './print.css';
import Image from 'next/image';

import { Order } from '@/types/apps/orderTypes';
import { Shipment } from '@/types/apps/shipmentTypes';
import { Button } from '@mui/material';
import { useState } from 'react';
import Loader from '@/components/Loader';

export const onDownloadLabel = (labelUrl: string, fileName = "purchased-label.pdf") => {
  // try {
  // const response = await fetch(labelUrl);
  // window.open(labelUrl, "_blank"); // open PDF in new tab
  // if (!response.ok) throw new Error("Failed to fetch label");

  // const blob = await response.blob();
  // const blobUrl = window.URL.createObjectURL(blob);

  // const link = document.createElement("a");
  // link.href = blobUrl;
  // link.download = fileName;
  // document.body.appendChild(link);
  // link.click();
  // link.remove();
  // URL.revokeObjectURL(blobUrl);
  // } catch (err) {
  //   console.error("Label download failed:", err);
  // }
  const link = document.createElement("a");
  link.href = labelUrl;
  link.download = fileName; // <--- this only works if the server allows cross-origin downloads
  document.body.appendChild(link);
  link.click();
  link.remove();
};

const PreviewCard = ({ invoiceData, shipmentData, onImageClick }: { invoiceData: Order | undefined; shipmentData: Shipment | undefined; onImageClick: () => void }) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const onPurchaseLabel = async () => {
    setIsLoading(true)
    try {
      let response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/shipments/${shipmentData?.easypost_shipment_id}/purchase/${shipmentData?.selected_rate?.rate_id}`, {
        method: 'GET',
      });
      if (!response.ok) throw new Error("Failed to purchase label");
      const apiResponse: any = await response.json();
      onDownloadLabel(apiResponse.data.label_url)
      console.log("Label purchased:", apiResponse);
    } catch (err) {
      console.error("Purchase label failed:", err);
    } finally {
      setIsLoading(false)
    }
  }
  return (
    <Card className='previewCard'>
      <CardContent className='sm:!p-12'>
        <Grid container spacing={6}>
          <Grid item xs={12}>
            <div className='p-6 bg-actionHover rounded'>
              <div className='flex justify-between flex-col gap-6 sm:flex-row'>
                <div className='flex flex-col gap-4'>
                  <Logo />
                  <div>
                    <Typography color='text.primary'>Office 149, 450 South Brand Brooklyn</Typography>
                    <Typography color='text.primary'>San Diego County, CA 91905, USA</Typography>
                    <Typography color='text.primary'>+1 (123) 456 7891</Typography>
                  </div>
                </div>
                <div className='flex flex-col items-start sm:items-end gap-4'>
                  <Typography variant='h5'>{`Invoice #${invoiceData?._id.slice(0, 8)}`}</Typography>
                  <Typography>{`Order ID: ${invoiceData?.orderId}`}</Typography>
                  <Typography>{`Payment: ${invoiceData?.paymentMethod} (${invoiceData?.paymentStatus})`}</Typography>
                  <Typography>{`Status: ${invoiceData?.status}`}</Typography>
                </div>
              </div>
            </div>
          </Grid>

          <Grid item xs={12}>
            <Grid container spacing={6}>
              <Grid item xs={12} sm={6}>
                <div className='flex flex-col gap-4'>
                  <Typography className='font-medium' color='text.primary'>
                    Invoice To:
                  </Typography>
                  <div>
                    <Typography>{invoiceData?.name}</Typography>
                    <Typography>{invoiceData?.address}</Typography>
                    <Typography>
                      {' '}
                      {invoiceData?.city}, {invoiceData?.zipCode}, {invoiceData?.country}
                    </Typography>
                    <Typography>{invoiceData?.contact}</Typography>
                    <Typography>{invoiceData?.email}</Typography>
                  </div>
                </div>
              </Grid>
              <Grid item xs={12} sm={6}>
                {invoiceData?.image && (
                  <div className='flex flex-col gap-4'>
                    <Typography className='font-medium' color='text.primary'>
                      Product Image:
                    </Typography>
                    <div className='w-32 h-32 border rounded overflow-hidden'>
                      <a download={`order-image-${invoiceData._id}.jpg`} onClick={onImageClick}>
                        <Image src={invoiceData.image.url!} alt='Product Image' width={128} height={128} />
                      </a>
                    </div>
                  </div>
                )}
              </Grid>
            </Grid>
          </Grid>

          <Grid item xs={12}>
            <div className='overflow-x-auto border rounded'>
              <table className={`${tableStyles} min-w-full text-sm`}>
                <thead className='bg-muted'>
                  <tr>
                    <th className='p-3 text-left'>Item</th>
                    <th className='p-3 text-left'>Size</th>
                    <th className='p-3 text-left'>Back Type</th>
                    <th className='p-3 text-left'>Qty</th>
                    <th className='p-3 text-left'>Price</th>
                    {/* <th className='p-3 text-left'>Total</th> */}
                  </tr>
                </thead>
                <tbody>
                  {invoiceData?.cart.map((item, index) => (
                    <tr key={index} className='border-t'>
                      <td className='p-3'>{item.title}</td>
                      <td className='p-3'>{item.size}</td>
                      <td className='p-3'>{item.backType}</td>
                      <td className='p-3'>{item.orderQuantity}</td>
                      <td className='p-3'>${(+item.price).toFixed(2)}</td>
                      {/* <td className='p-3'>${(item.price * item.orderQuantity).toFixed(2)}</td> */}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Grid>

          <Grid item xs={12}>
            <div className='flex justify-between flex-col sm:flex-row gap-4'>
              <div className='flex flex-col gap-1'>
                {/* <Typography className='font-medium' color='text.primary'>
                  Salesperson:
                </Typography>
                <Typography>Tommy Shelby</Typography> */}
                <Typography>Thanks for your business</Typography>
              </div>
              <div className='min-w-[200px]'>
                <div className='flex justify-between'>
                  <Typography>Subtotal:</Typography>
                  <Typography>${invoiceData?.subTotal}</Typography>
                </div>
                <div className='flex justify-between'>
                  <Typography>Shipping:</Typography>
                  <Typography>${shipmentData?.selected_rate?.shipment_cost}</Typography>
                </div>
                <div className='flex justify-between'>
                  <Typography>Discount:</Typography>
                  <Typography>${invoiceData?.discount}</Typography>
                </div>
                <Divider className='my-2' />
                <div className='flex justify-between font-medium'>
                  <Typography>Total:</Typography>
                  <Typography>${(Number(invoiceData?.totalAmount || 0) + Number(shipmentData?.selected_rate?.shipment_cost || 0)).toFixed(2)}</Typography>
                </div>
              </div>
            </div>
          </Grid>

          <Grid item xs={12}>
            <Divider className='border-dashed' />
          </Grid>
          <Grid item xs={12}>
            <Typography>
              <Typography component='span' className='font-medium' color='text.primary'>
                Note:
              </Typography>{' '}
              It was a pleasure working with you and your team. We hope you will keep us in mind for future projects.
            </Typography>
          </Grid>
          {shipmentData && (
            <>
              <Grid item xs={12}><Divider className='my-6' /></Grid>
              <Grid item xs={12}>
                <Typography variant='h5' className='font-medium'>Shipment Details</Typography>
              </Grid>


              <Grid item xs={12}>
                <Grid container spacing={6}>

                  <Grid item xs={12} sm={6}>
                    <Typography className='font-medium' color='text.primary'>Ship To:</Typography>
                    <div className='mt-2'>
                      <Typography>{shipmentData.to_address.name}</Typography>
                      <Typography>{shipmentData.to_address.street1}</Typography>
                      {shipmentData.to_address.street2 && <Typography>{shipmentData.to_address.street2}</Typography>}
                      <Typography>{`${shipmentData.to_address.city}, ${shipmentData.to_address.zip}, ${shipmentData.to_address.country}`}</Typography>
                      {shipmentData.to_address.phone && <Typography>{shipmentData.to_address.phone}</Typography>}
                    </div>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography className='font-medium' color='text.primary'>Ship From:</Typography>
                    <div className='mt-2'>
                      <Typography>{shipmentData.from_address?.name}</Typography>
                      <Typography>{shipmentData.from_address?.street1}</Typography>
                      {shipmentData.from_address?.street2 && (<Typography>{shipmentData.from_address.street2}</Typography>)}
                      <Typography>{`${shipmentData.from_address?.city}, ${shipmentData.from_address?.zip}, ${shipmentData.from_address?.country}`}</Typography>
                      {shipmentData.from_address?.phone && <Typography>{shipmentData.from_address.phone}</Typography>}
                    </div>
                  </Grid>
                </Grid>
              </Grid>
              <Grid item xs={12}>
                <Typography className='font-medium' color='text.primary'>Parcels:</Typography>
                <div className='overflow-x-auto border rounded mt-3'>
                  <table className='min-w-full text-sm'>
                    <thead className='bg-muted'>
                      <tr>
                        <th className='p-3 text-left'>Length</th>
                        <th className='p-3 text-left'>Width</th>
                        <th className='p-3 text-left'>Height</th>
                        <th className='p-3 text-left'>Weight</th>
                        <th className='p-3 text-left'>Package</th>
                      </tr>
                    </thead>
                    <tbody>
                      {shipmentData.parcels.map((p, i) => (
                        <tr key={i} className='border-t'>
                          <td className='p-3'>{p.length || '-'}</td>
                          <td className='p-3'>{p.width || '-'}</td>
                          <td className='p-3'>{p.height || '-'}</td>
                          <td className='p-3'>{p.weight}</td>
                          <td className='p-3'>{p.predefined_package || '-'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Grid>

              {shipmentData.selected_rate && (
                <Grid item xs={12}>
                  <Typography className='font-medium' color='text.primary'>Selected Rate:</Typography>


                  <div className='mt-3 border rounded p-4'>
                    <div className='flex justify-between'>
                      <Typography>Carrier:</Typography>
                      <Typography>{shipmentData.selected_rate.carrier}</Typography>
                    </div>
                    <div className='flex justify-between'>
                      <Typography>Service:</Typography>
                      <Typography>{shipmentData.selected_rate.service}</Typography>
                    </div>
                    <div className='flex justify-between'>
                      <Typography>Cost:</Typography>
                      <Typography>${shipmentData.selected_rate.shipment_cost}</Typography>
                    </div>
                    <div className='flex justify-between'>
                      <Typography>Est. Days:</Typography>
                      <Typography>{shipmentData.selected_rate.estimated_days}</Typography>
                    </div>
                  </div>
                </Grid>
              )}

              {(shipmentData.tracking_number || shipmentData.tracking_url) && (
                <Grid item xs={12}>
                  <Typography className='font-medium' color='text.primary'>Tracking:</Typography>


                  <div className='mt-3 border rounded p-4'>
                    {shipmentData.tracking_number && (
                      <div className='flex justify-between'>
                        <Typography>Tracking Number:</Typography>
                        <Typography>{shipmentData.tracking_number}</Typography>
                      </div>
                    )}


                    {shipmentData.tracking_url && (
                      <div className='flex justify-between'>
                        <Typography>URL:</Typography>
                        <a href={shipmentData.tracking_url} target='_blank' className='text-primary underline'>View Tracking</a>
                      </div>
                    )}
                  </div>
                </Grid>
              )}

              {shipmentData.label_url && (
                <Grid item xs={12}>
                  <Typography className='font-medium' color='text.primary'>Label:</Typography>

                  <div className='mt-3'>
                    <Grid item xs={12}>
                      <Button variant='contained' fullWidth>
                        <a href={shipmentData.label_url} target='_blank' className='underline'>Download Label ({shipmentData.label_format})</a>
                      </Button>
                    </Grid>
                  </div>
                </Grid>
              )}

              {!shipmentData.label_url && (
                <Grid item xs={12}>
                  <Typography className='font-medium' color='text.primary'>Label:</Typography>

                  <div className='mt-3'>
                    <Grid item xs={12}>
                      <Button variant='contained' fullWidth onClick={() => onPurchaseLabel()}>
                        <Loader loading={isLoading}>
                          <a className='underline'>Download Label</a>
                        </Loader>
                      </Button>
                    </Grid>
                  </div>
                </Grid>
              )}



              {shipmentData.notes && (
                <Grid item xs={12}>
                  <Typography className='font-medium' color='text.primary'>Shipment Notes:</Typography>
                  <Typography className='mt-2'>{shipmentData.notes}</Typography>
                </Grid>
              )}
            </>
          )}
        </Grid>
      </CardContent>
    </Card>
  );
};

export default PreviewCard;
