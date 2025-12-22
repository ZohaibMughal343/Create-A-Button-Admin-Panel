'use client';
import React from 'react';
import useElementSubmit from '@/hooks/useElementSubmit';
import ElementCategoryList from '../../elementCatagoryList';
import EditorElementUpload from '../../globalImgUpload';
import { useGetElementQuery } from '@/redux-store/services/element';
import CustomTextField from '@/@core/components/mui/TextField';
import ErrorMsg from '@/components/common/error-msg';
import { Button } from '@mui/material';
import Loader from '@/components/Loader';
import ElementTags from '../../elementTags';

const EditElement = ({ id }: { id: string }) => {
  const { data: elementData, isLoading, isError, error } = useGetElementQuery(id);

  const {
    errors,
    control,
    editorElement,
    setEditorElement,
    handleSubmit,
    register,
    isSubmitted,
    handleSubmitEditElement,
    editElementLoading,
    tags,
    setTags,
    error: validationError
  } = useElementSubmit();

  if (isError) {
    return <div className='text-red-500'>Error fetching element data</div>;
  }

  if (isLoading) {
    return <div className='text-gray-500'>Loading...</div>;
  }

  return (
    <div className='max-w-md mx-auto'>
      <form onSubmit={handleSubmit(values => handleSubmitEditElement(values, id))}>
        <div className='mb-6 bg-backgroundPaper px-6 py-8 rounded-md'>
          <EditorElementUpload
            isSubmitted={isSubmitted}
            setImage={setEditorElement}
            image={editorElement}
            default_img={elementData?.element}
          />

          <div className='mb-6'>
            <p className='mb-0 text-base'>Element Name</p>
            <CustomTextField
              {...register('element_name', {
                required: `Element name is required!`
              })}
              className='input w-full h-[44px] rounded-md border border-gray6 text-base mt-3'
              type='text'
              name='element_name'
              placeholder='Enter element name'
              defaultValue={elementData?.element_name}
            />
            <ErrorMsg msg={(errors?.element_name?.message as string) || ''} />
          </div>

          <ElementCategoryList register={register} default_value={elementData?.elementCategoryId} />

          <ElementTags
            register={register}
            tags={tags}
            setTags={setTags}
            error={validationError}
            default_value={elementData?.element_tags}
          />

          <Button type='submit' variant='contained' className='w-full' disabled={editElementLoading}>
            <Loader loading={editElementLoading}>Edit Element</Loader>
          </Button>
        </div>
      </form>
    </div>
  );
};

export default EditElement;
