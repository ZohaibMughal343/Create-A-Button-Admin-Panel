'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
    Box,
    Button,
    Card,
    CardContent,
    Drawer,
    IconButton,
    MenuItem,
    Skeleton,
    TablePagination,
    Typography,
    Paper,
    Stack,
    Avatar,
    Tooltip,
    CircularProgress,
} from '@mui/material';
import classnames from 'classnames';
import { useParams } from 'next/navigation';

import DebouncedInput from '@/components/common/debounced-input';
import CustomTextField from '@core/components/mui/TextField';
import ErrorMsg from '@/components/common/error-msg';
import tableStyles from '@core/styles/table.module.css';
import TablePaginationComponent from '@/components/TablePaginationComponent';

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
    useReactTable,
} from '@tanstack/react-table';

import { formatDistanceToNow } from 'date-fns';

import {
    useGetAllFeedbacksQuery,
    useDeleteFeedbackMutation,
} from '@/redux-store/services/feedback';
import { useQueryErrorHandler } from '@/hooks/useQueryErrorHandler';

import type { IFeedbackItem } from '@/types/apps/feedbackTypes';

const FeedbackDrawer = ({ open, feedback, onClose }: { open: boolean; feedback: IFeedbackItem | null; onClose: () => void }) => {
    const [snack, setSnack] = useState<{ severity: string; message: string } | null>(null);

    if (!feedback) return null;

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(feedback.email || '');
            setSnack({ severity: 'success', message: 'Email copied' });
        } catch {
            setSnack({ severity: 'error', message: 'Copy failed' });
        }
    };

    // const handleSendPreview = async () => {
    //     if (!feedback.email) {
    //         setSnack({ severity: 'error', message: 'No email' });
    //         return;
    //     }
    //     try {
    //         await sendPreviewEmail({ to: feedback.email, feedbackId: feedback._id }).unwrap();
    //         setSnack({ severity: 'success', message: 'Preview sent' });
    //     } catch (err) {
    //         console.error(err);
    //         setSnack({ severity: 'error', message: 'Send failed' });
    //     }
    // };

    return (
        <>
            <Drawer anchor="right" open={open} onClose={onClose}>
                <Box sx={{ width: 560, p: 3 }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                        <Box>
                            <Typography variant="h6">Feedback details</Typography>
                            <Typography variant="body2" color="text.secondary">ID: {feedback._id}</Typography>
                        </Box>

                        <Stack direction="row" spacing={1}>
                            <Tooltip title="Copy email">
                                <IconButton onClick={handleCopyEmail}><i className="tabler-copy" /></IconButton>
                            </Tooltip>

                            {/* <Button
                                variant="contained"
                                startIcon={<i className="tabler-mail" />}
                                onClick={handleSendPreview}
                                disabled={!feedback.email || sendingPreview}
                            >
                                Preview
                            </Button> */}

                            <IconButton onClick={onClose}><i className="tabler-x" /></IconButton>
                        </Stack>
                    </Stack>

                    <Stack spacing={2}>
                        <Stack direction="row" spacing={1} alignItems="center">
                            {Array.from({ length: 5 }).map((_, i) => {
                                const filled = i < (feedback.rating || 0);
                                return (
                                    <Avatar
                                        key={i}
                                        src={STAR_CDN}
                                        variant="square"
                                        sx={{ width: 28, height: 28, mr: 0.5, opacity: filled ? 1 : 0.25, borderRadius: '6px' }}
                                    />
                                );
                            })}
                            <Typography variant="subtitle1" ml={1}>{feedback.rating ?? '—'} / 5</Typography>
                        </Stack>

                        <Box>
                            <Typography variant="subtitle2">Message</Typography>
                            <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>{feedback.comment || '—'}</Typography>
                        </Box>

                        <Box>
                            <Typography variant="subtitle2">Email</Typography>
                            <Typography variant="body1">{feedback.email || '—'}</Typography>
                        </Box>

                        <Box>
                            <Typography variant="subtitle2">Metadata</Typography>
                            <Paper variant="outlined" sx={{ p: 1, fontFamily: 'monospace', fontSize: 12 }}>{JSON.stringify(feedback?.metadata || {}, null, 2)}</Paper>
                        </Box>
                    </Stack>
                </Box>
            </Drawer>

            {snack && (
                <Box sx={{ position: 'fixed', right: 20, bottom: 20 }}>
                    <Paper sx={{ p: 1 }}>{snack.message}</Paper>
                </Box>
            )}
        </>
    );
};

const STAR_CDN = 'https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/72x72/2b50.png';

export default function FeedbackTables() {
    // Query hooks
    const { data: feedbacks, isLoading, isError, error, refetch, isFetching } = useGetAllFeedbacksQuery();
    const { handleQueryError } = useQueryErrorHandler();

    const [globalFilter, setGlobalFilter] = useState<string>('');
    const [data, setData] = useState<IFeedbackItem[]>([]);
    const [filteredData, setFilteredData] = useState<IFeedbackItem[]>([]);
    const [isOpen, setIsOpen] = useState(false);
    const [selected, setSelected] = useState<IFeedbackItem | null>(null);

    const [deleteFeedback, { isLoading: deleting }] = useDeleteFeedbackMutation();
    // const [sendPreviewEmail, { isLoading: sendingPreview }] = useSendPreviewEmailMutation();

    // Hooks
    const { lang: locale } = useParams();

    useEffect(() => {
        if (feedbacks?.feedback) {
            setData(feedbacks.feedback);
            setFilteredData(feedbacks.feedback);
        }
    }, [feedbacks]);

    // Normalize metadata shape if present
    const meta = feedbacks?.metadata ?? { page: 1, limit: 10, totalCount: (feedbacks?.feedback ?? []).length };

    // Column helper
    const columnHelper = createColumnHelper<IFeedbackItem>();

    const columns = useMemo(
        () => [
            columnHelper.accessor('_id', {
                header: 'ID',
                cell: ({ row }) => {
                    // use the table instance available on row to read pagination state
                    const pageIndex = table.getState().pagination.pageIndex || 0;
                    const pageSize = table.getState().pagination.pageSize || 10;
                    const rowIndex = row.index + 1;
                    return (
                        <Typography className='font-medium' color='text.primary'>
                            {/* #{row.original._id} */}{rowIndex}.
                        </Typography>
                    );
                },
            }),
            columnHelper.accessor('rating', {
                header: 'Rating',
                cell: ({ row }) => {
                    const rating = Number(row.original.rating || 0);
                    return (
                        <Stack direction="row" spacing={0.5} alignItems="center">
                            {Array.from({ length: 5 }).map((_, i) => {
                                const filled = i < rating;
                                return (
                                    <Avatar
                                        key={i}
                                        src={STAR_CDN}
                                        variant="square"
                                        sx={{
                                            width: 20,
                                            height: 20,
                                            bgcolor: 'transparent',
                                            opacity: filled ? 1 : 0.25,
                                            borderRadius: '4px',
                                        }}
                                        alt={filled ? 'filled' : 'empty'}
                                    />
                                );
                            })}
                        </Stack>
                    );
                },
            }),
            columnHelper.accessor('comment', {
                header: 'Message',
                cell: ({ row }) => (
                    <Typography noWrap sx={{ maxWidth: 420 }}>
                        {row.original.comment || '—'}
                    </Typography>
                ),
            }),
            columnHelper.accessor('email', {
                header: 'Email',
                cell: ({ row }) => (
                    <Typography noWrap sx={{ maxWidth: 220 }}>
                        {row.original.email || '—'}
                    </Typography>
                ),
            }),
            columnHelper.accessor('createdAt', {
                header: 'Submitted',
                cell: ({ row }) => (
                    <Typography variant="body2">
                        {formatDistanceToNow(new Date(row.original.createdAt || Date.now()), {
                            addSuffix: true,
                        })}
                    </Typography>
                ),
            }),
            columnHelper.accessor('action', {
                header: 'Actions',
                enableSorting: false,
                cell: ({ row }) => (
                    <Stack direction="row" spacing={1} justifyContent="flex-end">
                        <Tooltip title="View details">
                            <IconButton
                                size="small"
                                onClick={() => {
                                    setSelected(row.original);
                                    setIsOpen(true);
                                }}
                            >
                                <i className="tabler-eye" />
                            </IconButton>
                        </Tooltip>

                        {/* <Tooltip title="Send preview email">
                            <span>
                                <Button
                                    size="small"
                                    variant="outlined"
                                    onClick={async () => {
                                        if (!row.original.email) return alert('No email for this feedback');
                                        try {
                                            await sendPreviewEmail({
                                                to: row.original.email,
                                                feedbackId: row.original._id,
                                            }).unwrap();
                                            alert('Preview sent');
                                        } catch (err) {
                                            console.error(err);
                                            alert('Send failed');
                                        }
                                    }}
                                    disabled={!row.original.email || sendingPreview}
                                >
                                    Preview
                                </Button>
                            </span>
                        </Tooltip> */}

                        <Tooltip title="Delete feedback">
                            <IconButton
                                size="small"
                                color="error"
                                onClick={async () => {
                                    if (!confirm('Delete this feedback?')) return;
                                    try {
                                        await deleteFeedback(row.original._id).unwrap();
                                        refetch();
                                    } catch (err) {
                                        console.error(err);
                                        alert('Delete failed');
                                    }
                                }}
                                disabled={deleting}
                            >
                                <i className="tabler-trash" />
                            </IconButton>
                        </Tooltip>
                    </Stack>
                ),
            }),
        ],
        // include deps that change the behavior inside cells
        [deleting, deleteFeedback, refetch]
    );

    const table = useReactTable({
        data: filteredData || [],
        columns,
        state: { globalFilter },
        initialState: { pagination: { pageIndex: 0, pageSize: 10 } },
        enableRowSelection: true,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getFacetedRowModel: getFacetedRowModel(),
        getFacetedUniqueValues: getFacetedUniqueValues(),
        getFacetedMinMaxValues: getFacetedMinMaxValues(),
        onGlobalFilterChange: setGlobalFilter,
    });

    useEffect(() => {
        if (!!error) {
            handleQueryError(error);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [error]);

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
                    backgroundColor: theme => theme.palette.error.light + '20'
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
                        <Typography variant='body2' color='text.secondary'></Typography>
                    </Box>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card>
            <CardContent className="flex justify-between flex-col items-start md:items-center md:flex-row gap-4">
                <div className="flex max-sm:flex-col max-sm:is-full sm:items-center gap-4">
                    <DebouncedInput
                        value={globalFilter ?? ''}
                        onChange={(value) => setGlobalFilter(String(value))}
                        placeholder="Search feedback"
                        className="max-sm:w-full sm:w-[250px]"
                    />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 is-full sm:is-auto">
                    <div className="flex items-center gap-2 is-full sm:is-auto">
                        <Typography className="hidden sm:block">Show</Typography>
                        <CustomTextField
                            select
                            value={table.getState().pagination.pageSize}
                            onChange={(e) => table.setPageSize(Number(e.target.value))}
                            className="w-[70px]"
                        >
                            <MenuItem value={10}>10</MenuItem>
                            <MenuItem value={25}>25</MenuItem>
                            <MenuItem value={50}>50</MenuItem>
                        </CustomTextField>
                    </div>

                    <Stack direction="row" spacing={1} alignItems="center">
                        <Button variant="contained" startIcon={<i className="tabler-refresh" />} onClick={() => refetch()} disabled={isFetching}>
                            {isFetching ? <CircularProgress size={18} /> : 'Refresh'}
                        </Button>
                    </Stack>
                </div>
            </CardContent>

            <div className="overflow-x-auto">
                <table className={`${tableStyles.table} ${tableStyles.myTable}`}>
                    <thead>
                        {table.getHeaderGroups().map((hg) => (
                            <tr key={hg.id}>
                                {hg.headers.map((header) => (
                                    <th key={header.id} style={{ textAlign: 'left', padding: '8px 12px' }}>
                                        {flexRender(header.column.columnDef.header, header.getContext())}
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>

                    <tbody>
                        {table.getRowModel().rows.map((row) => (
                            <tr key={row.id} className={classnames({ selected: row.getIsSelected() })}>
                                {row.getVisibleCells().map((cell) => {
                                    const isActionCell = cell.column.id === 'comment';
                                    return (
                                        <td key={cell.id} style={{ width: isActionCell ? '8rem' : undefined }}>
                                            <div style={{ width: isActionCell ? '16rem' : undefined }}>
                                                {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                            </div>
                                        </td>
                                    );
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <TablePagination
                component={() => <TablePaginationComponent table={table} />}
                count={meta.totalCount ?? table.getFilteredRowModel().rows.length}
                rowsPerPage={table.getState().pagination.pageSize}
                page={table.getState().pagination.pageIndex}
                onPageChange={(_, page) => {
                    table.setPageIndex(page);
                }}
                onRowsPerPageChange={(e) => table.setPageSize(Number(e.target.value))}
            />

            {/* Drawer (selected feedback) */}
            <FeedbackDrawer open={isOpen} feedback={selected} onClose={() => setIsOpen(false)} />
        </Card >
    );
}