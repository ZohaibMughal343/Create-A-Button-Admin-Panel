'use client';
import React, { useEffect } from 'react';
import CustomTextField from '@/@core/components/mui/TextField';
import ErrorMsg from '@/components/common/error-msg';
import { Box, Button, Card, CardContent, MenuItem, Skeleton, Typography } from '@mui/material';
import useTemplateSubmit from '@/hooks/useTemplateSubmit';
import { useGetTemplateQuery } from '@/redux-store/services/template';
import TemplateImgUpload from '../../globalImgUpload';
import TemplateTags from '../../templateTags';
import TemplateCategoryList from '../../templateCatagoryList';
import TemplateJsonFile from '../../globalJsonUpload';
import Loader from '@/components/Loader';

const EditTemplate = ({ id }: { id: string }) => {
  const { data: templateData, isLoading, isError, error } = useGetTemplateQuery(id);

  const {
    errors,
    register,
    handleSubmit,
    setTemplateImg,
    templateImg,
    isSubmitted,
    handleSubmitEditTemplate,
    editTemplateLoading,
    selectedPlan,
    setSelectedPlan,
    templateType,
    setTemplateType,
    tags,
    setTags,
    error: errorTags,
    setTemplateJson,
    templateJson
  } = useTemplateSubmit();

  useEffect(() => {
    if (templateData?.data?.selectedPlan) {
      setSelectedPlan(templateData?.data?.selectedPlan);
    }
    if (templateData?.data?.templateType) {
      setTemplateType(templateData?.data?.templateType);
    }
    if (templateData?.data?.templateTags) {
      setTags(templateData?.data?.templateTags);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [templateData]);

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
    <div className='max-w-md mx-auto'>
      <form onSubmit={handleSubmit(values => handleSubmitEditTemplate(values, id))}>
        <div className='mb-6 bg-backgroundPaper px-6 py-8 rounded-md'>
          <div className='col-span-12 lg:col-span-4'>
            <TemplateImgUpload
              isSubmitted={isSubmitted}
              setImage={setTemplateImg}
              default_img={templateData?.data?.templateThumbnail}
              image={templateImg}
            />

            <div className='mb-6'>
              <p className='mb-0 text-base'>Template Name</p>
              <CustomTextField
                {...register('name', {
                  required: `Name is required!`
                })}
                className='input w-full h-[44px] rounded-md border border-gray6 text-base mt-3'
                type='text'
                name='name'
                placeholder='Template Name Here'
                defaultValue={templateData?.data?.templateName}
              />
              <ErrorMsg msg={(errors?.name?.message as string) || ''} />
            </div>

            <TemplateJsonFile
              isSubmitted={isSubmitted}
              setJson={setTemplateJson}
              jsonFile={templateJson?.name}
              default_json={templateData?.data?.templateJsonUrl}
            />
            <TemplateCategoryList register={register} default_value={templateData?.data?.templateCategoryId} />

            <div className='flex flex-col justify-center gap-2 mb-4'>
              <Typography className='hidden sm:block'>Select Plan</Typography>
              <CustomTextField
                select
                value={selectedPlan}
                onChange={e => setSelectedPlan(e.target.value)}
                className='w-full'
              >
                <MenuItem value='standard'>Non Premium Plan</MenuItem>
                <MenuItem value='premium'>Premium Plan</MenuItem>
              </CustomTextField>
            </div>

            {selectedPlan === "premium" ? <div className='mb-6'>
              <p className='mb-0 text-base'>Price</p>
              <CustomTextField
                {...register('template_price', {
                  required: `Price is required!`
                })}
                className='input w-full h-[44px] rounded-md border border-gray6 text-base mt-3'
                type='text'
                name='template_price'
                placeholder='Enter Price Here'
                defaultValue={templateData?.data?.templatePrice}
              />
              <ErrorMsg msg={(errors?.template_price?.message as string) || ''} />
            </div> : null}

            <div className='flex flex-col justify-center gap-2 mb-4'>
              <Typography className='hidden sm:block'>Template Type</Typography>
              <CustomTextField
                select
                value={templateType}
                onChange={e => setTemplateType(e.target.value)}
                className='w-full'
              >
                <MenuItem value='circle'>Circle</MenuItem>
                <MenuItem value='square'>Square</MenuItem>
                {/* <MenuItem value='triangle'>Triangle</MenuItem> */}
              </CustomTextField>
            </div>

            <TemplateTags
              register={register}
              tags={tags}
              setTags={setTags}
              error={errorTags}
              default_value={templateData?.data?.templateTags}
            />

            <Button type='submit' variant='contained' className='w-full' disabled={editTemplateLoading}>
              <Loader loading={editTemplateLoading}>Edit Template</Loader>
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default EditTemplate;
