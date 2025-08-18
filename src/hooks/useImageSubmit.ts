'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { notifyError, notifySuccess } from '@/utils/toast';
import { useAddImageMutation, useEditImageMutation } from '@/redux-store/services/image';
import { useRouter } from 'next/navigation';

const useImageSubmit = () => {
  const [editorImg, setEditorImg] = useState<File | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const [addImage, { isLoading: addImageLoading }] = useAddImageMutation();
  const [editImage, { isLoading: editImageLoading }] = useEditImageMutation();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    setValue,
    reset
  } = useForm();

  const router = useRouter();

  const handleSubmitImage = async (data: { image_name: string }) => {
    try {
      const image_data = {
        image: editorImg,
        imagename: data.image_name
      };

      const formData = new FormData();
      if (!!image_data.image) {
        formData.append('image', image_data.image!);
      }
      if (!!image_data.imagename) {
        formData.append('imagename', image_data.imagename);
      }

      const res = await addImage(formData);
      if ('error' in res) {
        if ('data' in res.error!) {
          const errorData = res.error.data as { message?: string };
          if (typeof errorData.message === 'string') {
            return notifyError(errorData.message);
          }
        }
      } else {
        notifySuccess('Category added successfully');
        setIsSubmitted(true);
        reset();
        setEditorImg(null);
      }
    } catch (error) {
      console.log(error);
      notifyError('Something went wrong');
    }
  };

  //handle Submit edit Image
  const handleSubmitEditImage = async (data: any, id: string) => {
    try {
      const image_data = {
        image: editorImg,
        imagename: data.image_name
      };

      const formData = new FormData();
      if (!!image_data.image) {
        formData.append('image', image_data.image!);
      }
      if (!!image_data.imagename) {
        formData.append('imagename', image_data.imagename);
      }

      const res = await editImage({ id, formData });
      if ('error' in res) {
        if ('data' in res.error!) {
          const errorData = res.error.data as { message?: string };
          if (typeof errorData.message === 'string') {
            return notifyError(errorData.message);
          }
        }
      } else {
        notifySuccess('Category update successfully');
        router.push('/en/dashboard/images');
        setIsSubmitted(true);
        reset();
      }
    } catch (error) {
      console.log(error);
      notifyError('Something went wrong');
    }
  };
  return {
    errors,
    control,
    editorImg,
    setEditorImg,
    handleSubmit,
    addImageLoading,
    register,
    handleSubmitImage,
    isSubmitted,
    handleSubmitEditImage,
    editImageLoading,
    setValue
  };
};

export default useImageSubmit;
