'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

// MUI Imports
import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Chip,
  MenuItem,
  Skeleton,
  Typography,
  useTheme
} from '@mui/material';
import { useColorScheme } from '@mui/material/styles';

// Components
import OptionMenu from '@core/components/option-menu';
import CustomTextField from '@/@core/components/mui/TextField';

// Redux
import { useGetRecentOrdersQuery, useUpdateStatusMutation } from '@/redux-store/services/order';

// Styles
import tableStyles from '@core/styles/table.module.css';

// Types
import type { Row } from '@tanstack/react-table';
import type { ThemeColor, SystemMode } from '@core/types';
import type { InvoiceTypeWithAction, IStatus } from '@/types/apps/invoiceTypes';

type StatusColor = {
  text: string;
  color: string;
  backgroundColor: string;
};

const statusMap: Record<keyof IStatus, StatusColor> = {
  delivered: { text: 'Delivered', color: '#FFFFFF', backgroundColor: '#0D944798' },
  pending: { text: 'Pending', color: '#FFFFFF', backgroundColor: '#FF9F4388' },
  processing: { text: 'Processing', color: '#FFFFFF', backgroundColor: '#3068B398' },
  cancel: { text: 'Cancelled', color: '#FFFFFF', backgroundColor: '#FF4C5188' }
};

// const statusColors: Record<string, { bg: string; color: string }> = {
//   delivered: { bg: '#28C76f29', color: '#28C76F' },
//   processing: { bg: '#00BAD129', color: '#00BAD1' },
//   pending: { bg: '#FF9F4329', color: '#FF9F43' },
//   cancel: { bg: '#FF4C5129', color: '#FF4C51' }
// };

const menuItemSx = {
  '&:hover': {
    backgroundColor: '#7367F029',
    color: '#7367F0'
  }
};

const SimpleSelectField = ({ row }: { row: Row<InvoiceTypeWithAction> }) => {
  const [updateStatus, { isLoading }] = useUpdateStatusMutation();

  const handleStatusChange = (id: string, status: keyof IStatus) => {
    updateStatus({ id, status: { status } });
  };

  return (
    <CustomTextField
      select
      id={`select-status-${row.original?._id}`}
      value={row.original?.status}
      onChange={e => handleStatusChange(row.original?._id, e.target.value as keyof IStatus)}
      className='max-sm:is-full sm:is-[160px]'
      SelectProps={{ displayEmpty: true }}
      sx={{
        '& .MuiSelect-select': {
          backgroundColor: statusMap[row.original.status]?.backgroundColor ?? '#6B728029',
          color: statusMap[row.original.status]?.color ?? '#6B7280',
          fontWeight: 600,
          borderRadius: '4px'
        }
      }}
    >
      {/* <MenuItem value='' sx={menuItemSx}>
        Select Status
      </MenuItem> */}
      <MenuItem value='delivered' sx={menuItemSx}>
        {isLoading ? 'Loading...' : 'Delivered'}
      </MenuItem>
      <MenuItem value='processing' sx={menuItemSx}>
        {isLoading ? 'Loading...' : 'Processing'}
      </MenuItem>
      <MenuItem value='pending' sx={menuItemSx}>
        {isLoading ? 'Loading...' : 'Pending'}
      </MenuItem>
      <MenuItem value='cancel' sx={menuItemSx}>
        {isLoading ? 'Loading...' : 'Cancelled'}
      </MenuItem>
    </CustomTextField>
  );
};

const LastTransaction = ({ serverMode }: { serverMode: SystemMode }) => {
  const { data, isLoading, isError, error } = useGetRecentOrdersQuery();
  const { mode } = useColorScheme();
  const theme = useTheme();
  const _mode = (mode === 'system' ? serverMode : mode) || serverMode;
  const { lang: locale } = useParams();

  if (isLoading) {
    return (
      <Card className='pb-4 px-2'>
        <Skeleton variant='rounded' className='w-full mt-4' height={35} />
        <Skeleton variant='rounded' className='w-full mt-4' height={35} />
        <Skeleton variant='rounded' className='w-full mt-4' height={35} />
        <Skeleton variant='rounded' className='w-full mt-4' height={35} />
        <Skeleton variant='rounded' className='w-full mt-4' height={35} />
        <Skeleton variant='rounded' className='w-full mt-4' height={35} />
      </Card>
    );
  }

  if (isError) {
    return (
      <Card
        sx={{
          borderColor: 'error.main',
          backgroundColor: theme.palette.error.light + '20'
        }}
        className='my-[20px] max-w-full py-[1px] px-[2px] border-l-[5px]'
      >
        <CardContent className='flex items-center h-[50px]'>
          <Box>
            <Typography variant='h6' color='error.main'>
              {error && typeof error === 'object' && 'status' in error
                ? ((error.data as any)?.message ?? (error.data as any)?.error ?? 'An unexpected error occurred.')
                : 'Network error — Please check your internet connection.'}
            </Typography>
            <Typography variant='body2' color='text.secondary' />
          </Box>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader title='Recent Orders' action={<OptionMenu options={['Show all entries', 'Refresh', 'Download']} />} />
      <div className='overflow-x-auto'>
        <table className={tableStyles.table}>
          <thead className='uppercase'>
            <tr className='border-be'>
              <th className='leading-6 plb-4 font-semibold pli-2 pis-6 text-left'>ID</th>
              <th className='leading-6 plb-4 font-semibold pli-8'>Order Date</th>
              <th className='leading-6 plb-4 font-semibold pli-8'>Customer</th>
              <th className='leading-6 plb-4 font-semibold pli-8'>Amount</th>
              <th className='leading-6 plb-4 font-semibold pli-8'>Status</th>
              <th className='leading-6 plb-4 font-semibold pli-2 pie-6 text-center'>Invoice</th>
            </tr>
          </thead>
          <tbody>
            {data?.orders.slice(0, 10).filter(order => order.paymentStatus === 'success').map((order, index) => {
              const formattedDate = new Date(order.createdAt).toLocaleDateString();

              return (
                <tr key={order._id} className='border-0'>
                  <td className='pli-2 plb-3 pis-6 text-left'>
                    <div className='flex flex-col'>
                      <Typography variant='body2' color='text.primary' fontSize={16}>
                        {index + 1}.
                      </Typography>
                    </div>
                  </td>
                  <td className='pli-8 plb-3'>
                    <div className='flex flex-col'>
                      <Typography
                        className='font-medium whitespace-normal break-all line-clamp-2 truncate'
                        color='text.primary'
                      >
                        {formattedDate}
                      </Typography>
                    </div>
                  </td>
                  <td className='pli-8 plb-3'>
                    <Typography
                      className='font-medium whitespace-normal break-all line-clamp-2 truncate w-[180px]'
                      color='text.primary'
                    >
                      {order.name}
                    </Typography>
                  </td>
                  <td className='pli-8 plb-3'>
                    <Typography color='text.primary'>${order.totalAmount.toLocaleString()}</Typography>
                  </td>
                  <td className='pli-8 plb-3'>
                    <SimpleSelectField row={{ original: order } as Row<InvoiceTypeWithAction>} />
                  </td>
                  <td className='pli-2 plb-3 pie-6 text-center'>
                    <div className='inline-flex items-center'>
                      <Button
                        variant='tonal'
                        size='small'
                        className='text-primary hover:bg-actionHover'
                        component={Link}
                        href={`/${locale}/dashboard/orders/${order._id}`}
                      >
                        <i className='tabler-eye text-[22px]' />
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

export default LastTransaction;
