'use client';

import React, { useEffect, useMemo } from 'react';
import { Box, Typography, Button, Grid, Divider, IconButton } from '@mui/material';
import CustomTextField from '@/@core/components/mui/TextField';
import type { ButtonSizeConfig, QuantityRange } from '@/types/apps/productTypes';
import { BUTTON_SIZES } from '@/types/apps/productTypes';

const emptyQuantityRange = (): QuantityRange => ({
  minQuantity: 0,
  maxQuantity: 0,
  discountPercent: 0
});

const emptySizeConfig = (size: number): ButtonSizeConfig => ({
  size,
  price: 0, // Single base price for the size
  productWidth: 0,
  productHeight: 0,
  outerScaleFactorInches: 0,
  innerScaleFactorInches: 0,
  quantityRanges: [emptyQuantityRange()]
});

/** Legacy size item from API (old shape with basePrice in ranges). */
type LegacySizeItem = {
  size: number;
  name?: string;
  price?: number;
  productWidth?: number;
  productHeight?: number;
  outerScaleFactorInches?: number;
  innerScaleFactorInches?: number;
  quantityRanges?: Array<{
    minQuantity: number;
    maxQuantity: number;
    basePrice?: number; // Old field
    discountPercent: number;
  }>;
};

/** Ensures we have exactly one config per BUTTON_SIZES, merged with defaults. Supports legacy API shape. */
function normalizeSizeConfigs(existing: (ButtonSizeConfig | LegacySizeItem)[] | undefined): ButtonSizeConfig[] {
  const bySize = new Map<number, ButtonSizeConfig>();
  (existing || []).forEach(c => {
    const legacy = c as LegacySizeItem;
    const hasNewShape = Array.isArray(legacy.quantityRanges) && legacy.quantityRanges.length > 0;

    // Extract base price from first range if legacy format, otherwise use price field
    const basePrice = hasNewShape && legacy.quantityRanges![0]?.basePrice
      ? legacy.quantityRanges![0].basePrice
      : (legacy.price ?? 0);

    // Remove basePrice from ranges and keep only discount info
    const quantityRanges = hasNewShape
      ? legacy.quantityRanges!.map(({ minQuantity, maxQuantity, discountPercent }) => ({
        minQuantity,
        maxQuantity,
        discountPercent
      }))
      : [{ minQuantity: 0, maxQuantity: 0, discountPercent: 0 }];

    bySize.set(Number(legacy.size), {
      _id: (c as ButtonSizeConfig)._id,
      size: Number(legacy.size),
      price: Number(basePrice),
      productWidth: Number(legacy.productWidth ?? 0),
      productHeight: Number(legacy.productHeight ?? 0),
      outerScaleFactorInches: Number(legacy.outerScaleFactorInches ?? 0),
      innerScaleFactorInches: Number(legacy.innerScaleFactorInches ?? 0),
      quantityRanges
    });
  });
  return BUTTON_SIZES.map(s => bySize.get(s) ?? emptySizeConfig(s));
}

type IPropType = {
  sizeType: ButtonSizeConfig[];
  setSizeType: React.Dispatch<React.SetStateAction<ButtonSizeConfig[]>>;
  default_value?: ButtonSizeConfig[];
};

const ProductSizeType = ({ sizeType, setSizeType, default_value }: IPropType) => {
  const normalized = useMemo(() => normalizeSizeConfigs(sizeType.length ? sizeType : default_value), [default_value, sizeType]);

  useEffect(() => {
    if (default_value && default_value.length > 0) {
      setSizeType(normalizeSizeConfigs(default_value));
    } else if (sizeType.length !== BUTTON_SIZES.length) {
      setSizeType(normalizeSizeConfigs(sizeType));
    }
  }, [default_value, setSizeType]);

  const updateSizeConfig = (sizeIndex: number, field: keyof Omit<ButtonSizeConfig, 'quantityRanges'>, value: number) => {
    const updated = [...sizeType];
    if (!updated[sizeIndex]) updated[sizeIndex] = emptySizeConfig(BUTTON_SIZES[sizeIndex]);
    updated[sizeIndex] = { ...updated[sizeIndex], [field]: value };
    setSizeType(updated);
  };

  const updateDimension = (sizeIndex: number, field: keyof ButtonSizeConfig, value: string) => {
    const num = parseFloat(value) || 0;
    updateSizeConfig(sizeIndex, field, num);
  };

  const updateQuantityRange = (
    sizeIndex: number,
    rangeIndex: number,
    field: keyof QuantityRange,
    value: string
  ) => {
    const updated = [...sizeType];
    if (!updated[sizeIndex]) updated[sizeIndex] = emptySizeConfig(BUTTON_SIZES[sizeIndex]);
    const ranges = [...(updated[sizeIndex].quantityRanges || [])];
    if (!ranges[rangeIndex]) ranges[rangeIndex] = emptyQuantityRange();
    const num = field === 'discountPercent' ? parseFloat(value) || 0 : parseInt(value, 10) || 0;
    ranges[rangeIndex] = { ...ranges[rangeIndex], [field]: num };
    updated[sizeIndex] = { ...updated[sizeIndex], quantityRanges: ranges };
    setSizeType(updated);
  };

  const addQuantityRange = (sizeIndex: number) => {
    const updated = [...sizeType];
    if (!updated[sizeIndex]) updated[sizeIndex] = emptySizeConfig(BUTTON_SIZES[sizeIndex]);
    updated[sizeIndex] = {
      ...updated[sizeIndex],
      quantityRanges: [...(updated[sizeIndex].quantityRanges || []), emptyQuantityRange()]
    };
    setSizeType(updated);
  };

  const removeQuantityRange = (sizeIndex: number, rangeIndex: number) => {
    const updated = [...sizeType];
    if (!updated[sizeIndex]) return;
    const ranges = updated[sizeIndex].quantityRanges.filter((_, i) => i !== rangeIndex);
    updated[sizeIndex] = {
      ...updated[sizeIndex],
      quantityRanges: ranges.length ? ranges : [emptyQuantityRange()]
    };
    setSizeType(updated);
  };

  const displaySizes = sizeType.length === BUTTON_SIZES.length ? sizeType : normalized;

  return (
    <Box className='mb-6 mt-4'>
      {BUTTON_SIZES.map((sizeVal, sizeIndex) => {
        const config = displaySizes[sizeIndex] ?? emptySizeConfig(sizeVal);
        const ranges = config.quantityRanges || [emptyQuantityRange()];
        return (
          <Box key={sizeVal} mb={4}>
            <Typography variant='subtitle1' fontWeight={600} color='primary' gutterBottom>
              Button size: {sizeVal.toFixed(2)}"
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={2.4}>
                <Typography variant='subtitle2'>Base Price ($)</Typography>
                <CustomTextField
                  fullWidth
                  type='number'
                  placeholder='Base price'
                  value={config.price || ''}
                  onChange={e => updateDimension(sizeIndex, 'price', e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={2.4}>
                <Typography variant='subtitle2'>Product Width (in)</Typography>
                <CustomTextField
                  fullWidth
                  type='number'
                  value={config.productWidth || ''}
                  onChange={e => updateDimension(sizeIndex, 'productWidth', e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={2.4}>
                <Typography variant='subtitle2'>Product Height (in)</Typography>
                <CustomTextField
                  fullWidth
                  type='number'
                  value={config.productHeight || ''}
                  onChange={e => updateDimension(sizeIndex, 'productHeight', e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={2.4}>
                <Typography variant='subtitle2'>Outer Boundary (in)</Typography>
                <CustomTextField
                  fullWidth
                  type='number'
                  value={config.outerScaleFactorInches || ''}
                  onChange={e => updateDimension(sizeIndex, 'outerScaleFactorInches', e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={2.4}>
                <Typography variant='subtitle2'>Inner Boundary (in)</Typography>
                <CustomTextField
                  fullWidth
                  type='number'
                  value={config.innerScaleFactorInches || ''}
                  onChange={e => updateDimension(sizeIndex, 'innerScaleFactorInches', e.target.value)}
                />
              </Grid>
            </Grid>

            <Typography variant='subtitle2' sx={{ mt: 3, mb: 1, display: 'block' }}>
              Quantity-based discounts (min – max qty, discount %)
            </Typography>
            <Grid container spacing={2} alignItems='center' sx={{ mb: 2 }}>
              <Grid item xs={12} sm={4} md={3}>
                <Typography variant='subtitle2' sx={{ mt: 3, mb: 1, display: 'block' }}>
                  Min Quantity
                </Typography>
              </Grid>
              <Grid item xs={12} sm={4} md={3}>
                <Typography variant='subtitle2' sx={{ mt: 3, mb: 1, display: 'block' }}>
                  Max Quantity
                </Typography>
              </Grid>
              <Grid item xs={12} sm={4} md={3}>
                <Typography variant='subtitle2' sx={{ mt: 3, mb: 1, display: 'block' }}>
                  Discount Percentage
                </Typography>
              </Grid>
            </Grid>
            {ranges.map((range, rangeIndex) => (
              <Grid key={rangeIndex} container spacing={2} alignItems='center' sx={{ mb: 2 }}>
                <Grid item xs={12} sm={4} md={3}>
                  <CustomTextField
                    fullWidth
                    size='small'
                    type='number'
                    placeholder='Min qty'
                    inputProps={{ min: 0 }}
                    value={range.minQuantity === 0 ? '' : range.minQuantity}
                    onChange={e => updateQuantityRange(sizeIndex, rangeIndex, 'minQuantity', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={4} md={3}>
                  <CustomTextField
                    fullWidth
                    size='small'
                    type='number'
                    placeholder='Max qty'
                    inputProps={{ min: 0 }}
                    value={range.maxQuantity === 0 ? '' : range.maxQuantity}
                    onChange={e => updateQuantityRange(sizeIndex, rangeIndex, 'maxQuantity', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={4} md={3}>
                  <CustomTextField
                    fullWidth
                    size='small'
                    type='input'
                    placeholder='Discount %'
                    inputProps={{ min: 0, max: 100 }}
                    value={range.discountPercent === 0 ? '' : range.discountPercent}
                    onChange={e => updateQuantityRange(sizeIndex, rangeIndex, 'discountPercent', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} md={2}>
                  <IconButton
                    size='small'
                    color='error'
                    onClick={() => removeQuantityRange(sizeIndex, rangeIndex)}
                    disabled={ranges.length <= 1}
                    aria-label='Remove range'
                  >
                    <i className='tabler-trash text-textSecondary' />
                  </IconButton>
                </Grid>
              </Grid>
            ))}
            <Button variant='outlined' size='small' onClick={() => addQuantityRange(sizeIndex)} sx={{ mt: 1 }}>
              Add quantity discount range
            </Button>

            {sizeIndex < BUTTON_SIZES.length - 1 && (
              <Divider sx={{ mt: 4, borderBottomStyle: 'dashed', borderBottomWidth: 2 }} />
            )}
          </Box>
        );
      })}
    </Box>
  );
};

export default ProductSizeType;