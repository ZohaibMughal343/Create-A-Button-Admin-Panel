'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { notifyError, notifySuccess } from '@/utils/toast';
import { useAddImageMutation, useEditImageMutation } from '@/redux-store/services/image';
import { useRouter } from 'next/navigation';

const useImageSubmit = () => {
  const [editorImg, setEditorImg] = useState<File | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const [name, setName] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [tags, setTags] = useState<string[]>([]);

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
        image_name: data.image_name,
        image_tags: tags
      };

      const formData = new FormData();
      if (!!image_data.image) {
        formData.append('image', image_data.image!);
      }
      if (!!image_data.image_name) {
        formData.append('image_name', image_data.image_name);
      }
      if (image_data.image_tags.length === 0) {
        setError('Please add at least one tag.');
        return;
      } else {
        setError('');
      }
      if (!!image_data.image_tags) {
        formData.append('image_tags', JSON.stringify(image_data.image_tags));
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
        notifySuccess('Image added successfully');
        setIsSubmitted(true);
        reset();
        setTags([]);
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
        image_name: data.image_name,
        image_tags: tags
      };

      const formData = new FormData();
      if (!!image_data.image) {
        formData.append('image', image_data.image!);
      }
      if (!!image_data.image_name) {
        formData.append('image_name', image_data.image_name);
      }
      if (image_data.image_tags.length === 0) {
        setError('Please add at least one tag.');
        return;
      } else {
        setError('');
      }
      if (!!image_data.image_tags) {
        formData.append('image_tags', JSON.stringify(image_data.image_tags));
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
        notifySuccess('Image update successfully');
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
    tags,
    setTags,
    error,
    setError,
    setValue
  };
};

export default useImageSubmit;
