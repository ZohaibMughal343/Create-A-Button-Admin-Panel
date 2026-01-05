'use client';
import React, { useEffect, useMemo, useState } from 'react';

import {
  Button,
  Card,
  CardContent,
  Drawer,
  IconButton,
  MenuItem,
  Skeleton,
  TablePagination,
  Typography
} from '@mui/material';

import classnames from 'classnames';

// Next Imports
import Link from 'next/link';
import { useParams } from 'next/navigation';

import ErrorMsg from '@/components/common/error-msg';
import tableStyles from '@core/styles/table.module.css';
import OptionMenu from '@core/components/option-menu';
import CustomTextField from '@core/components/mui/TextField';

// Util Imports
import { getLocalizedUrl } from '@/utils/i18n';

import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getFacetedMinMaxValues,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  Header,
  useReactTable
} from '@tanstack/react-table';

// Type Imports
import type { Locale } from '@configs/i18n';

import useFontSubmit from '@/hooks/useFontSubmit';
import type { IFontItem, FontRes } from '@/types/apps/fontTypes';
import DebouncedInput from '@/components/common/debounced-input';
import TablePaginationComponent from '@/components/TablePaginationComponent';
import { useDeleteFontMutation, useGetAllFontsQuery } from '@/redux-store/services/font';
import Loader from '@/components/Loader';
import GlobalFontUpload from '../globalFontUpload';
import FontTags from '../fontTags';

const FontTable = () => {
  const { data: fonts, isLoading, isError, error } = useGetAllFontsQuery();
  const [deleteFont, { }] = useDeleteFontMutation();

  const [globalFilter, setGlobalFilter] = useState<string>('');
  const [data, setData] = useState<IFontItem[]>([]);
  const [filteredData, setFilteredData] = useState<IFontItem[]>([]);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  // Hooks
  const { lang: locale } = useParams();

  useEffect(() => {
    if (fonts?.font) {
      setData(fonts.font);
      setFilteredData(fonts.font);
    }
  }, [fonts]);

  const columnHelper = createColumnHelper<FontRes>();

  const columns = useMemo(
    () => [
      columnHelper.accessor('_id', {
        header: 'ID',
        cell: ({ row }) => {
          const pageIndex = table.getState().pagination.pageIndex;
          const pageSize = table.getState().pagination.pageSize;
          const rowIndex = row.index + 1;
          return (
            <Typography className='font-medium' color='text.primary'>
              {/* #{row.original._id} */}
              {rowIndex}.
            </Typography>
          );
        }
      }),
      columnHelper.accessor('font_name', {
        header: 'Font Name',
        cell: ({ row }) => {
          return (
            <Typography className='font-medium whitespace-normal break-all line-clamp-2 truncate w-[180px]' color='text.primary'>
              {row.original.font_name}
            </Typography>
          );
        }
      }),
      columnHelper.accessor('font', {
        header: 'Sample',
        cell: ({ row }) => {
          const fontUrl = row.original.font;
          const fontName = row.original.font_name || `Font_${row.original._id}`;

          const fontFace = `@font-face {
                  font-family: '${fontName}';
                  src: url('${fontUrl}') format('woff2');
                  font-display: swap;
              }`;

          return (
            <>
              <style dangerouslySetInnerHTML={{ __html: fontFace }} />
              <Typography sx={{ fontFamily: `'${fontName}'`, fontSize: 16 }} className='line-clamp-1 w-80'>
                The quick brown fox jumps over the lazy dog.
              </Typography>
            </>
          );
        }
      }),
      columnHelper.accessor('action', {
        header: 'Action',
        enableSorting: false,
        cell: ({ row }) => (
          <div className='flex items-center'>
            <IconButton onClick={() => deleteFont(row.original._id)}>
              <i className='tabler-trash text-textSecondary' />
            </IconButton>
            <IconButton>
              <Link href={getLocalizedUrl(`dashboard/fonts/${row.original._id}`, locale as Locale)} className='flex'>
                <i className='tabler-pencil text-textSecondary' />
              </Link>
            </IconButton>

            {/* <OptionMenu
              iconButtonProps={{ size: 'medium' }}
              iconClassName='text-textSecondary'
              options={[
                {
                  text: 'Download',
                  icon: 'tabler-download',
                  menuItemProps: { className: 'flex items-center gap-2 text-textSecondary' }
                },
                {
                  text: 'Edit',
                  icon: 'tabler-pencil',
                  href: `/en/dashboard/fonts/${row.original._id}`,
                  linkProps: {
                    className: 'flex items-center is-full plb-2 pli-4 gap-2 text-textSecondary'
                  }
                },
                {
                  text: 'Duplicate',
                  icon: 'tabler-copy',
                  menuItemProps: { className: 'flex items-center gap-2 text-textSecondary' }
                }
              ]}
            /> */}
          </div>
        )
      })
    ],
    [data]
  );

  const table = useReactTable({
    data: filteredData || [],
    columns,
    state: { globalFilter },
    initialState: { pagination: { pageSize: 10 } },
    enableRowSelection: true,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    getFacetedMinMaxValues: getFacetedMinMaxValues(),
    onGlobalFilterChange: setGlobalFilter
  });

  const {
    errors,
    control,
    font,
    setFont,
    handleSubmit,
    addFontLoading,
    register,
    handleSubmitFontFile,
    isSubmitted,
    tags,
    setTags,
    error: validationError
  } = useFontSubmit();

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

  const EXCLUDED_SORT_COLUMNS = ["action", "invoice", "update status", "description"];

  const isSortable = (header: Header<any, unknown>) => {
    return !EXCLUDED_SORT_COLUMNS.includes(header.column.columnDef.header!.toString().toLowerCase())
  }

  return (
    <Card>
      <CardContent className='flex justify-between flex-col items-start md:items-center md:flex-row gap-4'>
        <div className='flex max-sm:flex-col max-sm:is-full sm:items-center gap-4'>
          <DebouncedInput
            value={globalFilter ?? ''}
            onChange={value => setGlobalFilter(String(value))}
            placeholder='Search Images'
            className='max-sm:w-full sm:w-[250px]'
          />
        </div>

        <div className='flex flex-col sm:flex-row items-center justify-between gap-4 is-full sm:is-auto'>
          <div className='flex items-center gap-2 is-full sm:is-auto'>
            <Typography className='hidden sm:block'>Show</Typography>
            <CustomTextField
              select
              value={table.getState().pagination.pageSize}
              onChange={e => table.setPageSize(Number(e.target.value))}
              className='w-[70px]'
            >
              <MenuItem value='10'>10</MenuItem>
              <MenuItem value='25'>25</MenuItem>
              <MenuItem value='50'>50</MenuItem>
            </CustomTextField>
          </div>

          <Button variant='contained' startIcon={<i className='tabler-plus' />} onClick={() => setIsOpen(true)}>
            Add Font
          </Button>

          <Drawer
            anchor='right'
            open={isOpen}
            onClose={() => setIsOpen(false)}
            PaperProps={{
              sx: { width: 400, p: 3 } // Adjust width here
            }}
          >
            <div className='col-span-12 lg:col-span-4'>
              <form onSubmit={handleSubmit(async data => await handleSubmitFontFile({ font_name: data.font_name }))}>
                <div className='mb-6 bg-backgroundPaper px-6 py-8 rounded-md'>
                  <GlobalFontUpload isSubmitted={isSubmitted} setFont={setFont} font={font} />

                  <div className='mb-6'>
                    <p className='mb-0 text-base'>Font Name</p>
                    <CustomTextField
                      {...register('font_name', {
                        required: `Font name is required!`
                      })}
                      className='input w-full h-[44px] rounded-md border border-gray6 text-base mt-3'
                      type='text'
                      name='font_name'
                      placeholder='Enter font name'
                    />
                    <ErrorMsg msg={(errors?.font_name?.message as string) || ''} />
                  </div>

                  <FontTags register={register} tags={tags} setTags={setTags} error={validationError} />

                  <Button type='submit' variant='contained' className='w-full' disabled={addFontLoading}>
                    <Loader loading={addFontLoading}>Add Font</Loader>
                  </Button>
                </div>
              </form>
            </div>
          </Drawer>
        </div>
      </CardContent>
      <div className='overflow-x-auto'>
        <table className={tableStyles.table}>
          <thead>
            {table.getHeaderGroups().map(headerGroup => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <th key={header.id}>
                    {header.isPlaceholder ? null : (
                      <>
                        <div
                          className={classnames({
                            'flex items-center gap-1.5': header.column.getIsSorted() || true,
                            'cursor-pointer select-none': header.column.getCanSort()
                          })}
                          onClick={header.column.getToggleSortingHandler()}
                        >
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          {isSortable(header) && ({
                            asc: <i className='tabler-arrow-up text-gray-400 text-lg' />,
                            desc: <i className='tabler-arrow-down text-gray-400 text-lg' />,
                            false: <i className='tabler-arrows-sort text-gray-400 text-lg' />,
                          }[header.column.getIsSorted() as 'asc' | 'desc'] ?? null)}
                        </div>
                      </>
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          {table?.getFilteredRowModel()?.rows?.length === 0 ? (
            <tbody>
              <tr>
                <td colSpan={table.getVisibleFlatColumns().length} className='text-center'>
                  No data available
                </td>
              </tr>
            </tbody>
          ) : (
            <tbody>
              {table
                ?.getRowModel()
                ?.rows?.slice(0, table.getState().pagination.pageSize)!
                .map(row => {
                  return (
                    <tr key={row.id} className={classnames({ selected: row.getIsSelected() })}>
                      {row.getVisibleCells().map(cell => {
                        const isActionCell = cell.column.id === 'action';
                        return (
                          <td key={cell.id} style={{ width: isActionCell ? "2rem" : undefined }}>
                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                          </td>
                        )
                      })}
                    </tr>
                  );
                })}
            </tbody>
          )}
        </table>
      </div>
      <TablePagination
        component={() => <TablePaginationComponent table={table} />}
        count={table.getFilteredRowModel().rows.length}
        rowsPerPage={table.getState().pagination.pageSize}
        page={table.getState().pagination.pageIndex}
        onPageChange={(_, page) => {
          table.setPageIndex(page);
        }}
        onRowsPerPageChange={e => table.setPageSize(Number(e.target.value))}
      />
    </Card >
  );
};

export default FontTable;
