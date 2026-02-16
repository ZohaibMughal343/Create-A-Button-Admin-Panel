import React, { useEffect } from 'react';
import { Box, Typography, Button, Grid, Divider } from '@mui/material';
import CustomTextField from '@/@core/components/mui/TextField';

type SizeItem = {
  name: string;
  size: number;
  price: number;
  productWidth: number;
  productHeight: number;
  outerScaleFactorInches: number;
  innerScaleFactorInches: number;
};

type IPropType = {
  sizeType: SizeItem[];
  setSizeType: React.Dispatch<React.SetStateAction<SizeItem[]>>;
  default_value?: SizeItem[];
};

const SizeType = ({ sizeType, setSizeType, default_value }: IPropType) => {
  useEffect(() => {
    if (default_value) {
      setSizeType(default_value);
    }
  }, [default_value, setSizeType]);

  const onInputChange = (index: number, field: keyof SizeItem, value: string) => {
    const updated = [...sizeType];

    const newItem = { ...updated[index], [field]: field === 'price' ? Number(value) : value };

    updated[index] = newItem;
    setSizeType(updated);
  };

  const addNewItem = () => {
    setSizeType([
      ...sizeType,
      { name: '', size: 0, price: 0, productWidth: 0, productHeight: 0, innerScaleFactorInches: 0, outerScaleFactorInches: 0 }
    ]);
  };

  return (
    <Box className='mb-6 mt-4'>
      {sizeType.map((item, index) => (
        <Box key={index} mb={4}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Typography variant='subtitle2'>Name</Typography>
              <CustomTextField
                fullWidth
                placeholder='e.g. Basic Plan'
                value={item.name}
                onChange={e => onInputChange(index, 'name', e.target.value)}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant='subtitle2'>Size</Typography>
              <CustomTextField
                fullWidth
                placeholder='e.g. 20.99'
                type='number'
                value={item.size}
                onChange={e => onInputChange(index, 'size', e.target.value)}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant='subtitle2'>Price</Typography>
              <CustomTextField
                fullWidth
                placeholder='e.g. 19.99'
                type='number'
                value={item.price}
                onChange={e => onInputChange(index, 'price', e.target.value)}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant='subtitle2'>Product Width</Typography>
              <CustomTextField
                fullWidth
                placeholder='e.g. 20.99'
                type='number'
                value={item.productWidth}
                onChange={e => onInputChange(index, 'productWidth', e.target.value)}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant='subtitle2'>Product Height</Typography>
              <CustomTextField
                fullWidth
                placeholder='e.g. 20.99'
                type='number'
                value={item.productHeight}
                onChange={e => onInputChange(index, 'productHeight', e.target.value)}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant='subtitle2'>Outer Boundary</Typography>
              <CustomTextField
                fullWidth
                placeholder='e.g. 20.99'
                type='number'
                value={item.outerScaleFactorInches}
                onChange={e => onInputChange(index, 'outerScaleFactorInches', e.target.value)}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant='subtitle2'>Inner Boundary</Typography>
              <CustomTextField
                fullWidth
                placeholder='e.g. 20.99'
                type='number'
                value={item.innerScaleFactorInches}
                onChange={e => onInputChange(index, 'innerScaleFactorInches', e.target.value)}
              />
            </Grid>
          </Grid>
          {sizeType.length - 1 > index && <Divider sx={{ my: 4, borderBottomStyle: 'dashed', borderBottomWidth: 2 }} />}
        </Box>
      ))}

      <Button variant='contained' color='primary' onClick={addNewItem}>
        Add More
      </Button>
    </Box>
  );
};

export default SizeType;
