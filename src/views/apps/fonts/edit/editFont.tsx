'use client';
import CustomTextField from '@/@core/components/mui/TextField';
import { useGetFontQuery } from '@/redux-store/services/font';
import GlobalFontUpload from '../globalFontUpload';
import useFontSubmit from '@/hooks/useFontSubmit';
import React from 'react';
import Loader from '@/components/Loader';
import { Button } from '@mui/material';
import ErrorMsg from '@/components/common/error-msg';
import FontTags from '../fontTags';

const EditFont = ({ id }: { id: string }) => {
  const { data: fontData, isLoading, isError, error } = useGetFontQuery(id);

  const {
    errors,
    control,
    font,
    setFont,
    handleSubmit,
    register,
    isSubmitted,
    handleSubmitEditFontFile,
    editFontLoading,
    tags,
    setTags,
    error: validationError
  } = useFontSubmit();

  if (isError) {
    return <div className='text-red-500'>Error fetching font data</div>;
  }

  if (isLoading) {
    return <div className='text-gray-500'>Loading...</div>;
  }

  return (
    <div className='max-w-md mx-auto'>
      <form onSubmit={handleSubmit(values => handleSubmitEditFontFile(values, id))}>
        <div className='mb-6 bg-backgroundPaper px-6 py-8 rounded-md'>
          <GlobalFontUpload isSubmitted={isSubmitted} setFont={setFont} font={font} default_font={fontData?.font} />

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
              defaultValue={fontData?.font_name}
            />
            <ErrorMsg msg={(errors?.font_name?.message as string) || ''} />
          </div>

          <FontTags
            register={register}
            tags={tags}
            setTags={setTags}
            error={validationError}
            default_value={fontData?.font_tags}
          />

          <Button type='submit' variant='contained' className='w-full' disabled={editFontLoading}>
            <Loader loading={editFontLoading}>Edit Image</Loader>
          </Button>
        </div>
      </form>
    </div>
  );
};

export default EditFont;
