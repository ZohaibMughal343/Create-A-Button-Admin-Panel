'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { notifyError, notifySuccess } from '@/utils/toast';
import { useAddFontMutation, useEditFontMutation } from '@/redux-store/services/font';
import { useRouter } from 'next/navigation';

const useFontSubmit = () => {
  const [font, setFont] = useState<File | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const [name, setName] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [tags, setTags] = useState<string[]>([]);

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

  const handleSubmitFontFile = async (data: { font_name: string }) => {
    try {
      const font_data = {
        font: font,
        font_name: data.font_name,
        font_tags: tags
      };

      const formData = new FormData();
      if (!!font_data.font) {
        formData.append('font', font_data.font!);
      }
      if (!!font_data.font_name) {
        formData.append('font_name', font_data.font_name);
      }
      if (font_data.font_tags.length === 0) {
        setError('Please add at least one tag.');
        return;
      } else {
        setError('');
      }
      if (!!font_data.font_tags) {
        formData.append('font_tags', JSON.stringify(font_data.font_tags));
      }
      console.log(font_data.font_tags);

      const res = await addFont(formData);
      if ('error' in res) {
        if ('data' in res.error!) {
          const errorData = res.error.data as { message?: string };
          if (typeof errorData.message === 'string') {
            return notifyError(errorData.message);
          }
        }
      } else {
        notifySuccess('Font added successfully');
        setIsSubmitted(true);
        reset();
        setTags([]);
        setFont(null);
      }
    } catch (error) {
      console.log(error);
      notifyError('Something went wrong');
    }
  };

  //handle Submit edit Image
  const handleSubmitEditFontFile = async (data: any, id: string) => {
    try {
      const font_data = {
        font: font,
        font_name: data.font_name,
        font_tags: tags
      };

      const formData = new FormData();
      if (!!font_data.font) {
        formData.append('font', font_data.font!);
      }
      if (!!font_data.font_name) {
        formData.append('font_name', font_data.font_name);
      }
      if (font_data.font_tags.length === 0) {
        setError('Please add at least one tag.');
        return;
      } else {
        setError('');
      }
      if (!!font_data.font_tags) {
        formData.append('font_tags', JSON.stringify(font_data.font_tags));
      }

      console.log(font_data.font_tags);

      const res = await editFont({ id, formData });
      if ('error' in res) {
        if ('data' in res.error!) {
          const errorData = res.error.data as { message?: string };
          if (typeof errorData.message === 'string') {
            return notifyError(errorData.message);
          }
        }
      } else {
        notifySuccess('Font update successfully');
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
    handleSubmitFontFile,
    isSubmitted,
    handleSubmitEditFontFile,
    editFontLoading,
    tags,
    setTags,
    error,
    setError
  };
};

export default useFontSubmit;
