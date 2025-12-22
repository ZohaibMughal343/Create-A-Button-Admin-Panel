'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { notifyError, notifySuccess } from '@/utils/toast';
import { useAddElementMutation, useEditElementMutation } from '@/redux-store/services/element';
import { useRouter } from 'next/navigation';

const useElementSubmit = () => {
  const [editorElement, setEditorElement] = useState<File | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const [name, setName] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [tags, setTags] = useState<string[]>([]);

  const [addElement, { isLoading: addElementLoading }] = useAddElementMutation();
  const [editElement, { isLoading: editElementLoading }] = useEditElementMutation();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    setValue,
    reset
  } = useForm();

  const router = useRouter();

  const handleSubmitElement = async (data: any) => {
    try {
      const element_data = {
        element: editorElement,
        element_name: data.element_name,
        element_tags: tags,
        category: data?.category
      };

      const formData = new FormData();
      if (!!element_data.element) {
        formData.append('element', element_data.element!);
      }
      if (!!element_data.element_name) {
        formData.append('element_name', element_data.element_name);
      }
      if (element_data.element_tags.length === 0) {
        setError('Please add at least one tag.');
        return;
      } else {
        setError('');
      }
      if (!!element_data.element_tags) {
        formData.append('element_tags', JSON.stringify(element_data.element_tags));
      }
      if (!!element_data.category) {
        formData.append('category', element_data.category);
      }

      const res = await addElement(formData);
      if ('error' in res) {
        if ('data' in res.error!) {
          const errorData = res.error.data as { message?: string };
          if (typeof errorData.message === 'string') {
            return notifyError(errorData.message);
          }
        }
      } else {
        notifySuccess('Element added successfully');
        setIsSubmitted(true);
        reset();
        setTags([]);
        setEditorElement(null);
      }
    } catch (error) {
      console.log(error);
      notifyError('Something went wrong');
    }
  };

  //handle Submit edit Element
  const handleSubmitEditElement = async (data: any, id: string) => {
    try {
      const element_data = {
        element: editorElement,
        element_name: data.element_name,
        element_tags: tags,
        category: data?.category
      };

      const formData = new FormData();
      if (!!element_data.element) {
        formData.append('element', element_data.element!);
      }
      if (!!element_data.element_name) {
        formData.append('element_name', element_data.element_name);
      }
      if (element_data.element_tags.length === 0) {
        setError('Please add at least one tag.');
        return;
      } else {
        setError('');
      }
      if (!!element_data.element_tags) {
        formData.append('element_tags', JSON.stringify(element_data.element_tags));
      }
      if (!!element_data.category) {
        formData.append('category', element_data.category);
      }

      const res = await editElement({ id, formData });
      if ('error' in res) {
        if ('data' in res.error!) {
          const errorData = res.error.data as { message?: string };
          if (typeof errorData.message === 'string') {
            return notifyError(errorData.message);
          }
        }
      } else {
        notifySuccess('Element update successfully');
        router.push('/en/dashboard/element/element-list');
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
    editorElement,
    setEditorElement,
    handleSubmit,
    register,
    handleSubmitElement,
    addElementLoading,
    isSubmitted,
    handleSubmitEditElement,
    editElementLoading,
    tags,
    setTags,
    error,
    setError,
    setValue
  };
};

export default useElementSubmit;
