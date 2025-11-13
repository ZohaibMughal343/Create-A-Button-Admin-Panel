'use client';
import React from 'react';
import useImageSubmit from '@/hooks/useImageSubmit';
import EditorImgUpload from '../globalImgUpload';
import { useGetImageQuery } from '@/redux-store/services/image';
import CustomTextField from '@/@core/components/mui/TextField';
import ErrorMsg from '@/components/common/error-msg';
import { Button } from '@mui/material';
import Loader from '@/components/Loader';
import ImageTags from '../imageTags';

const EditImage = ({ id }: { id: string }) => {
  const { data: imageData, isLoading, isError, error } = useGetImageQuery(id);

  const {
    errors,
    control,
    editorImg,
    setEditorImg,
    handleSubmit,
    register,
    isSubmitted,
    handleSubmitEditImage,
    editImageLoading,
    tags,
    setTags,
    error: validationError
  } = useImageSubmit();

  if (isError) {
    return <div className='text-red-500'>Error fetching image data</div>;
  }

  if (isLoading) {
    return <div className='text-gray-500'>Loading...</div>;
  }

  return (
    <div className='max-w-md mx-auto'>
      <form onSubmit={handleSubmit(values => handleSubmitEditImage(values, id))}>
        <div className='mb-6 bg-backgroundPaper px-6 py-8 rounded-md'>
          <EditorImgUpload
            isSubmitted={isSubmitted}
            setImage={setEditorImg}
            image={editorImg}
            default_img={imageData?.image}
          />

          <div className='mb-6'>
            <p className='mb-0 text-base'>Image Name</p>
            <CustomTextField
              {...register('image_name', {
                required: `Image name is required!`
              })}
              className='input w-full h-[44px] rounded-md border border-gray6 text-base mt-3'
              type='text'
              name='image_name'
              placeholder='Enter image name'
              defaultValue={imageData?.image_name}
            />
            <ErrorMsg msg={(errors?.name?.message as string) || ''} />
          </div>

          <ImageTags
            register={register}
            tags={tags}
            setTags={setTags}
            error={validationError}
            default_value={imageData?.image_tags}
          />

          <Button type='submit' variant='contained' className='w-full' disabled={editImageLoading}>
            <Loader loading={editImageLoading}>Edit Image</Loader>
          </Button>
        </div>
      </form>
    </div>
  );
};

export default EditImage;
