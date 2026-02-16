'use client';

// React & Next Imports
import React, { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';

// MUI Imports
import { Button, Grid, Card, CardContent, Typography, Divider, Box, Paper, Select, MenuItem } from '@mui/material';
// import { Category, Image, Info, LocalOffer } from '@mui/icons-material'

// Component Imports
import CustomTextField from '@/@core/components/mui/TextField';
import ErrorMsg from '@/components/common/error-msg';
import ProductCategory from '@/views/apps/category/productCategory';
import ProductImgUpload from '@/views/apps/products/productImgUpload';

// Hook
import useProductSubmit from '@/hooks/useProductSubmit';
import { useGetProductQuery } from '@/redux-store/services/product';
import BackType from '../backType';
import Loader from '@/components/Loader';
import ProductSizeType from '../sizeType';

const EditProductForm = ({ id }: { id: string }) => {
  const { data: productData, isLoading, isError, error } = useGetProductQuery(id);

  const {
    handleSubmit,
    handleEditProduct,
    editProductLoading,
    register,
    errors,
    setCategory,
    setbackType,
    backType,
    setSizes,
    setCanvasElement,
    canvasElement,
    sizes,
    setImg,
    img,
    isSubmitted,
    reset,
    setValue
  } = useProductSubmit();

  const { lang: locale } = useParams();
  const router = useRouter();

  useEffect(() => {
    Object.keys(productData || {}).forEach(key => {
      // @ts-ignore
      setValue(key, productData[key]);
    });
  }, [productData]);

  useEffect(() => {
    if (productData?.canvas_shape) {
      setCanvasElement(productData?.canvas_shape);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productData]);

  return (
    <form onSubmit={handleSubmit(values => handleEditProduct(values, id))} className='space-y-8'>
      {/* Page Header */}
      <Box mb={3}>
        <Typography variant='h4' fontWeight={600}>
          Add Product
        </Typography>
        <Typography color='text.secondary'>Fill in product information and publish.</Typography>
      </Box>

      <Grid container spacing={4}>
        {/* Left Panel */}
        <Grid item xs={12} md={4} className='space-y-5'>
          {/* Product Image */}
          <Card>
            <CardContent>
              <Box display='flex' alignItems='center' gap={1} mb={2}>
                {/* <Image color='primary' /> */}
                <Typography variant='subtitle1'>Product Image</Typography>
              </Box>
              <ProductImgUpload
                isSubmitted={isSubmitted}
                image={img}
                setImage={setImg}
                default_img={productData?.image}
              />
            </CardContent>
          </Card>

          {/* Category Selection */}
          <Card>
            <CardContent>
              <Box display='flex' alignItems='center' gap={1}>
                {/* <Category color='primary' /> */}
                <Typography variant='subtitle1'>Product Category</Typography>
              </Box>
              <ProductCategory setCategory={setCategory} default_value={productData?.category} />
              <ErrorMsg msg={errors?.category?.message as string} />
              {/* <Box display='flex' alignItems='center' gap={1} mb={3} mt={4}>
                <Typography variant='subtitle1'>Product Stock</Typography>
              </Box>
              <CustomTextField
                {...register('stock', { required: 'Stock is required!' })}
                fullWidth
                placeholder='e.g. 100'
                defaultValue={productData?.stock}
              />
              <ErrorMsg msg={errors?.stock?.message as string} /> */}
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Box display='flex' alignItems='center' gap={1}>
                <Typography variant='subtitle1'>Back Type Entries</Typography>
              </Box>

              <BackType backType={backType} setbackType={setbackType} default_value={productData?.backType} />
            </CardContent>
          </Card>
        </Grid>

        {/* Right Panel */}
        <Grid item xs={12} md={8} className='space-y-5'>
          {/* Product Info */}
          <Card>
            <CardContent>
              <Box display='flex' alignItems='center' gap={1} mb={2}>
                {/* <Info color='primary' /> */}
                <Typography variant='subtitle1'>Product Details</Typography>
              </Box>

              <CustomTextField
                {...register('title', { required: 'Product name is required!' })}
                label='Product Name'
                fullWidth
                // placeholder='e.g. iPhone 14 Pro Max'
                placeholder='e.g. button'
                defaultValue={productData?.title}
              />
              <ErrorMsg msg={errors?.title?.message as string} />

              {/* <Box mt={3}>
                <CustomTextField
                  {...register('sku', { required: 'SKU is required!' })}
                  label='SKU'
                  fullWidth
                  placeholder='FXSKU-123456'
                  defaultValue={productData?.sku}
                />
                <ErrorMsg msg={errors?.sku?.message as string} />
              </Box> */}

              <Box mt={3}>
                <CustomTextField
                  {...register('description')}
                  label='Description'
                  fullWidth
                  multiline
                  minRows={4}
                  placeholder='Optional product description...'
                  defaultValue={productData?.description}
                />
              </Box>
            </CardContent>
          </Card>

          {/* Pricing */}
          <Card>
            <CardContent>
              <Box display='flex' alignItems='center' gap={1} mb={2}>
                {/* <LocalOffer color='primary' /> */}
                <Typography variant='subtitle1'>Pricing</Typography>
              </Box>

              <CustomTextField
                {...register('price', { required: 'Price is required!' })}
                label='Base Price'
                fullWidth
                placeholder='e.g. $799'
                defaultValue={productData?.price}
              />
              <ErrorMsg msg={errors?.price?.message as string} />

              <Box mt={3}>
                <CustomTextField
                  {...register('discount', { required: 'Discount is required!' })}
                  label='Discount Price'
                  fullWidth
                  placeholder='e.g. $699'
                  defaultValue={productData?.discount}
                />
                <ErrorMsg msg={errors?.discount?.message as string} />
              </Box>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Box display='flex' alignItems='center' gap={1} mb={2}>
                {/* <LocalOffer color='primary' /> */}
                <Typography variant='subtitle1'>Canvas Element</Typography>
              </Box>
              <Box mt={3}>
                <CustomTextField
                  select
                  value={canvasElement}
                  onChange={e => setCanvasElement(e.target.value as 'circle' | 'square' | 'triangle')}
                  fullWidth
                >
                  <MenuItem value={'circle'}>Circle</MenuItem>
                  <MenuItem value={'square'}>Square</MenuItem>
                  {/* <MenuItem value={'triangle'}>Triangle</MenuItem> */}
                </CustomTextField>

                <ErrorMsg msg={errors?.canvas_shape?.message as string} />
              </Box>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <Box display='flex' alignItems='center' gap={1} mb={2}>
                {/* <LocalOffer color='primary' /> */}
                <Typography variant='subtitle1'>Product Sizes</Typography>
              </Box>
              <ProductSizeType sizeType={sizes} setSizeType={setSizes} default_value={productData?.sizes} />
              <ErrorMsg msg={errors?.sizes?.message as string} />
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Sticky Footer Actions */}
      <Paper
        elevation={3}
        sx={{
          position: 'sticky',
          bottom: 0,
          left: 0,
          zIndex: 100,
          padding: 2,
          backgroundColor: 'background.paper',
          display: 'flex',
          justifyContent: 'flex-end',
          gap: 2,
          mt: 6
        }}
      >
        <Button
          variant='outlined'
          color='secondary'
          onClick={() => {
            reset();
            router.push(`/${locale}/dashboard/products/list`);
          }}
        >
          Discard
        </Button>
        <Button type='submit' variant='contained' color='primary' className='w-80'>
          <Loader loading={editProductLoading}>Edit Published Product</Loader>
        </Button>
      </Paper>
    </form>
  );
};

export default EditProductForm;
