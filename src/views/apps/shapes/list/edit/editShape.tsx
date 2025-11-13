'use client';
import React from 'react';
import useShapeSubmit from '@/hooks/useShapeSubmit';
import ShapeCategoryList from '../../shapeCatagoryList';
import EditorShapeUpload from '../../globalImgUpload';
import { useGetShapeQuery } from '@/redux-store/services/shape';
import CustomTextField from '@/@core/components/mui/TextField';
import ErrorMsg from '@/components/common/error-msg';
import { Button } from '@mui/material';
import Loader from '@/components/Loader';
import ShapeTags from '../../shapeTags';

const EditShape = ({ id }: { id: string }) => {
  const { data: shapeData, isLoading, isError, error } = useGetShapeQuery(id);

  const {
    errors,
    control,
    editorShape,
    setEditorShape,
    handleSubmit,
    register,
    isSubmitted,
    handleSubmitEditShape,
    editShapeLoading,
    tags,
    setTags,
    error: validationError
  } = useShapeSubmit();

  if (isError) {
    return <div className='text-red-500'>Error fetching shape data</div>;
  }

  if (isLoading) {
    return <div className='text-gray-500'>Loading...</div>;
  }

  return (
    <div className='max-w-md mx-auto'>
      <form onSubmit={handleSubmit(values => handleSubmitEditShape(values, id))}>
        <div className='mb-6 bg-backgroundPaper px-6 py-8 rounded-md'>
          <EditorShapeUpload
            isSubmitted={isSubmitted}
            setImage={setEditorShape}
            image={editorShape}
            default_img={shapeData?.shape}
          />

          <div className='mb-6'>
            <p className='mb-0 text-base'>Shape Name</p>
            <CustomTextField
              {...register('shape_name', {
                required: `Shape name is required!`
              })}
              className='input w-full h-[44px] rounded-md border border-gray6 text-base mt-3'
              type='text'
              name='shape_name'
              placeholder='Enter shape name'
              defaultValue={shapeData?.shape_name}
            />
            <ErrorMsg msg={(errors?.shape_name?.message as string) || ''} />
          </div>

          <ShapeCategoryList register={register} default_value={shapeData?.shapeCategoryId} />

          <ShapeTags
            register={register}
            tags={tags}
            setTags={setTags}
            error={validationError}
            default_value={shapeData?.shape_tags}
          />

          <Button type='submit' variant='contained' className='w-full' disabled={editShapeLoading}>
            <Loader loading={editShapeLoading}>Edit Shape</Loader>
          </Button>
        </div>
      </form>
    </div>
  );
};

export default EditShape;
