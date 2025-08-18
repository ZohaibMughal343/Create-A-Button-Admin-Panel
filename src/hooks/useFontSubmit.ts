'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { notifyError, notifySuccess } from '@/utils/toast';
import { useAddFontMutation, useEditFontMutation } from '@/redux-store/services/font';
import { useRouter } from 'next/navigation';

const useFontSubmit = () => {
  const [font, setFont] = useState<File | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const [addFont, { isLoading: addFontLoading }] = useAddFontMutation();
  const [editFont, { isLoading: editFontLoading }] = useEditFontMutation();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset
  } = useForm();

  const router = useRouter();

  const handleSubmitImage = async (data: { font_name: string }) => {
    try {
      const font_data = {
        font: font,
        font_name: data.font_name
      };

      const formData = new FormData();
      if (!!font_data.font) {
        formData.append('font', font_data.font!);
      }
      if (!!font_data.font_name) {
        formData.append('font_name', font_data.font_name);
      }

      const res = await addFont(formData);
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
        setFont(null);
      }
    } catch (error) {
      console.log(error);
      notifyError('Something went wrong');
    }
  };

  //handle Submit edit Image
  const handleSubmitEditFont = async (data: any, id: string) => {
    try {
      const font_data = {
        font: font,
        font_name: data.font_name
      };

      const formData = new FormData();
      if (!!font_data.font) {
        formData.append('font', font_data.font!);
      }
      if (!!font_data.font_name) {
        formData.append('font_name', font_data.font_name);
      }

      const res = await editFont({ id, formData });
      if ('error' in res) {
        if ('data' in res.error!) {
          const errorData = res.error.data as { message?: string };
          if (typeof errorData.message === 'string') {
            return notifyError(errorData.message);
          }
        }
      } else {
        notifySuccess('Category update successfully');
        router.push('/en/dashboard/fonts');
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
    font,
    setFont,
    handleSubmit,
    addFontLoading,
    register,
    handleSubmitImage,
    isSubmitted,
    handleSubmitEditFont,
    editFontLoading
  };
};

export default useFontSubmit;
