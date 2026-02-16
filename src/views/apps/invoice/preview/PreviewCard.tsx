'use client';

// MUI Imports
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Divider from '@mui/material/Divider';

// Type Imports
import type { InvoiceType } from '@/types/apps/invoiceTypes';
import type { Order } from '@/types/apps/orderTypes';
import type { Shipment } from '@/types/apps/shipmentTypes';

// Component Imports
import Logo from '@/components/layout/shared/Logo';

// Style Imports
import tableStyles from '@core/styles/table.module.css';
import Image from 'next/image';

// @ts-ignore
import './print.css';

const PreviewCard = ({
  invoiceData,
  shipmentData,
  onImageClick
}: {
  invoiceData: Order | undefined;
  shipmentData: Shipment | undefined;
  onImageClick: () => void;
}) => {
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
                  <Typography color='text.primary'>{`Order ID: ${invoiceData?.orderId.split('_')[0]}`}</Typography>
                  <Typography color='text.primary'>{`Payment: ${invoiceData?.paymentMethod} (${invoiceData?.paymentStatus})`}</Typography>
                  <Typography color='text.primary'>{`Status: ${invoiceData?.status}`}</Typography>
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
                    <Typography> Name: {invoiceData?.name}</Typography>
                    <Typography> Street: {invoiceData?.address}</Typography>
                    <Typography>
                      Address: {invoiceData?.city}, {invoiceData?.zipCode}, {invoiceData?.country}
                    </Typography>
                    <Typography>Phone: {invoiceData?.contact}</Typography>
                    <Typography>Email: {invoiceData?.email}</Typography>
                  </div>
                </div>
              </Grid>
              <Grid item xs={12} sm={6}>
                {invoiceData?.image && (
                  <div className='flex flex-col items-end gap-4'>
                    <Typography className='font-medium mr-6' color='text.primary'>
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
                      <td className='p-3'>{item.size} Inch</td>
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
                <Typography>Thanks for your purchase</Typography>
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
                  <Typography>
                    $
                    {(
                      Number(invoiceData?.totalAmount || 0) + Number(shipmentData?.selected_rate?.shipment_cost || 0)
                    ).toFixed(2)}
                  </Typography>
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
            <div className='no-print w-full'>
              <Grid item xs={12}>
                <Divider className='my-6' />
              </Grid>
              <Grid item xs={12}>
                <Typography variant='h5' className='font-medium'>
                  Shipment Details
                </Typography>
              </Grid>

              <Grid item xs={12} mt={4}>
                <Grid container spacing={6}>
                  <Grid item xs={12} sm={6}>
                    <Typography className='font-medium' color='text.primary'>
                      Ship To:
                    </Typography>
                    <div className='mt-2'>
                      <Typography>{shipmentData.to_address.name}</Typography>
                      <Typography>{shipmentData.to_address.street1}</Typography>
                      {shipmentData.to_address.street2 && <Typography>{shipmentData.to_address.street2}</Typography>}
                      <Typography>{`${shipmentData.to_address.city}, ${shipmentData.to_address.zip}, ${shipmentData.to_address.country}`}</Typography>
                      {shipmentData.to_address.phone && <Typography>{shipmentData.to_address.phone}</Typography>}
                    </div>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography className='font-medium' color='text.primary'>
                      Ship From:
                    </Typography>
                    <div className='mt-2'>
                      <Typography>{shipmentData.from_address?.name}</Typography>
                      <Typography>{shipmentData.from_address?.street1}</Typography>
                      {shipmentData.from_address?.street2 && (
                        <Typography>{shipmentData.from_address.street2}</Typography>
                      )}
                      <Typography>{`${shipmentData.from_address?.city}, ${shipmentData.from_address?.zip}, ${shipmentData.from_address?.country}`}</Typography>
                      {shipmentData.from_address?.phone && <Typography>{shipmentData.from_address.phone}</Typography>}
                    </div>
                  </Grid>
                </Grid>
              </Grid>
              <Grid item xs={12} mt={4}>
                <Typography className='font-medium' color='text.primary'>
                  Parcels:
                </Typography>
                <div className='overflow-x-auto border rounded mt-3'>
                  <table className='min-w-full text-sm'>
                    <thead className='bg-muted'>
                      <tr>
                        <th className='p-3 text-left'>Length</th>
                        <th className='p-3 text-left'>Width</th>
                        <th className='p-3 text-left'>Height</th>
                        <th className='p-3 text-left'>Weight</th>
                        <th className='p-3 text-left w-32'>Packaging</th>
                      </tr>
                    </thead>
                    <tbody>
                      {shipmentData.parcels.map((p, i) => (
                        <tr key={i} className='border-t'>
                          <td className='p-3 text-left'>{`${p.length} Inches` || '-'}</td>
                          <td className='p-3 text-left'>{`${p.width} Inches` || '-'}</td>
                          <td className='p-3 text-left'>{`${p.height} Inches` || '-'}</td>
                          <td className='p-3 text-left'>{`${p.weight} oz` || '-'}</td>
                          <td className='p-3 text-left w-32'>{p.predefined_package || '-'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Grid>

              {/* {shipmentData.selected_rate && (
                <Grid item xs={12}>
                  <Typography className='font-medium' color='text.primary'>
                    Selected Rate:
                  </Typography>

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
              )} */}

              {(shipmentData.tracking_number || shipmentData.tracking_url) && (
                <Grid item xs={12}>
                  <Typography className='font-medium' color='text.primary'>
                    Tracking:
                  </Typography>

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
                        <a href={shipmentData.tracking_url} target='_blank' className='text-primary underline'>
                          View Tracking
                        </a>
                      </div>
                    )}
                  </div>
                </Grid>
              )}
            </div>
          )}
        </Grid>
      </CardContent>
    </Card>
  );
};

export default PreviewCard;
