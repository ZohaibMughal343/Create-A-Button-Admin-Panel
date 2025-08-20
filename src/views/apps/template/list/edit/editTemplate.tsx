'use client';
import React from 'react';
import CustomTextField from '@/@core/components/mui/TextField';
import ErrorMsg from '@/components/common/error-msg';
import { Box, Button, Card, CardContent, Skeleton, Typography } from '@mui/material';
import useTemplateSubmit from '@/hooks/useTemplateSubmit';
import { useGetTemplateQuery } from '@/redux-store/services/template';
import TemplateImgUpload from '../../globalImgUpload';
import TemplateTags from '../../templateTags';
import TemplateCategoryList from '../../templateCatagoryList';
import TemplateJsonFile from '../../globalJsonUpload';
import Loader from '@/components/Loader';

const EditTemplate = ({ id }: { id: string }) => {
  const { data: templateData, isError, isLoading } = useGetTemplateQuery(id);

  const {
    errors,
    register,
    handleSubmit,
    setTemplateImg,
    templateImg,
    isSubmitted,
    handleSubmitEditTemplate,
    editTemplateLoading,
    tags,
    setTags,
    error,
    setTemplateJson,
    templateJson
  } = useTemplateSubmit();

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
              Network error — Please check your internet connection.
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
              image={templateJson}
              default_json={templateData?.data?.templateJsonUrl}
            />
            <TemplateCategoryList register={register} default_value={templateData?.data?.templateCategoryId} />

            <TemplateTags
              register={register}
              tags={tags}
              setTags={setTags}
              error={error}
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
