'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { notifyError, notifySuccess } from '@/utils/toast';
import { useAddShapeMutation, useEditShapeMutation } from '@/redux-store/services/shape';
import { useRouter } from 'next/navigation';

const useShapeSubmit = () => {
  const [editorShape, setEditorShape] = useState<File | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const [name, setName] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [tags, setTags] = useState<string[]>([]);

  const [addShape, { isLoading: addShapeLoading }] = useAddShapeMutation();
  const [editShape, { isLoading: editShapeLoading }] = useEditShapeMutation();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    setValue,
    reset
  } = useForm();

  const router = useRouter();

  const handleSubmitShape = async (data: any) => {
    try {
      const shape_data = {
        shape: editorShape,
        shape_name: data.shape_name,
        shape_tags: tags,
        category: data?.category
      };

      const formData = new FormData();
      if (!!shape_data.shape) {
        formData.append('shape', shape_data.shape!);
      }
      if (!!shape_data.shape_name) {
        formData.append('shape_name', shape_data.shape_name);
      }
      if (shape_data.shape_tags.length === 0) {
        setError('Please add at least one tag.');
        return;
      } else {
        setError('');
      }
      if (!!shape_data.shape_tags) {
        formData.append('shape_tags', JSON.stringify(shape_data.shape_tags));
      }
      if (!!shape_data.category) {
        formData.append('category', shape_data.category);
      }

      const res = await addShape(formData);
      if ('error' in res) {
        if ('data' in res.error!) {
          const errorData = res.error.data as { message?: string };
          if (typeof errorData.message === 'string') {
            return notifyError(errorData.message);
          }
        }
      } else {
        notifySuccess('Shape added successfully');
        setIsSubmitted(true);
        reset();
        setTags([]);
        setEditorShape(null);
      }
    } catch (error) {
      console.log(error);
      notifyError('Something went wrong');
    }
  };

  //handle Submit edit Shape
  const handleSubmitEditShape = async (data: any, id: string) => {
    try {
      const shape_data = {
        shape: editorShape,
        shape_name: data.shape_name,
        shape_tags: tags,
        category: data?.category
      };

      const formData = new FormData();
      if (!!shape_data.shape) {
        formData.append('shape', shape_data.shape!);
      }
      if (!!shape_data.shape_name) {
        formData.append('shape_name', shape_data.shape_name);
      }
      if (shape_data.shape_tags.length === 0) {
        setError('Please add at least one tag.');
        return;
      } else {
        setError('');
      }
      if (!!shape_data.shape_tags) {
        formData.append('shape_tags', JSON.stringify(shape_data.shape_tags));
      }
      if (!!shape_data.category) {
        formData.append('category', shape_data.category);
      }

      const res = await editShape({ id, formData });
      if ('error' in res) {
        if ('data' in res.error!) {
          const errorData = res.error.data as { message?: string };
          if (typeof errorData.message === 'string') {
            return notifyError(errorData.message);
          }
        }
      } else {
        notifySuccess('Shape update successfully');
        router.push('/en/dashboard/shape/shape-list');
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
    editorShape,
    setEditorShape,
    handleSubmit,
    register,
    handleSubmitShape,
    addShapeLoading,
    isSubmitted,
    handleSubmitEditShape,
    editShapeLoading,
    tags,
    setTags,
    error,
    setError,
    setValue
  };
};

export default useShapeSubmit;
