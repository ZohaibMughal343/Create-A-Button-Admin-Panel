import React, { useEffect } from 'react';
import { Box, Typography, Button, Grid } from '@mui/material';
import CustomTextField from '@/@core/components/mui/TextField';

type BackItem = { name: string; price: number };

type IPropType = {
  backType: BackItem[];
  setbackType: React.Dispatch<React.SetStateAction<BackItem[]>>;
  default_value?: BackItem[];
};

const BackType = ({ backType, setbackType, default_value }: IPropType) => {
  useEffect(() => {
    if (default_value) {
      setbackType(default_value);
    }
  }, [default_value, setbackType]);

  const normalizeNumber = (value: string) => {
    const parsed = parseFloat(value);

    // Block invalid or negative values
    if (Number.isNaN(parsed) || parsed < 0) return '0.00';
    return parsed.toFixed(2);
  };

  const handleChange = (index: number, field: keyof BackItem, value: string) => {
    const updated = [...backType];

    if (field === 'price') {
      const parsed = parseFloat(normalizeNumber(value));
      updated[index] = { ...updated[index], [field]: parsed };
    } else {
      updated[index] = { ...updated[index], [field]: value };
    }

    setbackType(updated);
  };

  const addNewItem = () => {
    setbackType([...backType, { name: '', price: 0 }]);
  };

  return (
    <Box className='mb-6 mt-4'>
      {backType.map((item, index) => (
        <Box key={index} mb={4}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Typography variant='subtitle2'>Name</Typography>
              <CustomTextField
                fullWidth
                placeholder='e.g. Basic Plan'
                type='text'
                value={item.name}
                onChange={e => handleChange(index, 'name', e.target.value)}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant='subtitle2'>Price</Typography>
              <CustomTextField
                fullWidth
                placeholder='e.g. 19.99'
                type='number'
                value={item.price}
                onChange={e => handleChange(index, 'price', e.target.value)}
              />
            </Grid>
          </Grid>
        </Box>
      ))}

      <Button variant='contained' color='primary' onClick={addNewItem}>
        Add More
      </Button>
    </Box>
  );
};

export default BackType;
