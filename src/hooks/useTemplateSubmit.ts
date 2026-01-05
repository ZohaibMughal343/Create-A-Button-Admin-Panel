import { notifySuccess, notifyError } from '@/utils/toast';
import { useAddTemplateMutation, useEditTemplateMutation } from '@/redux-store/services/template';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useParams, useRouter } from 'next/navigation';

const useTemplateSubmit = () => {
  const [templateImg, setTemplateImg] = useState<File | null>(null);
  const [templateJson, setTemplateJson] = useState<File | null>(null);
  const [name, setName] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [templateChildren, setTemplateChildren] = useState<string[]>([]);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [selectedPlan, setSelectedPlan] = useState<string>('standard');
  const [templateType, setTemplateType] = useState<string>('square');
  const [tags, setTags] = useState<string[]>([]);

  const router = useRouter();
  // add
  const [addTemplate, { isLoading: addTemplateLoading }] = useAddTemplateMutation();
  // edit
  const [editTemplate, { isLoading: editTemplateLoading }] = useEditTemplateMutation();

  // react hook form
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
    reset
  } = useForm();

  const { lang: locale } = useParams();

  //handleSubmitTemplate
  const handleSubmitTemplate = async (data: any) => {
    try {
      if (!templateImg) {
        return notifyError('Image is required');
      }
      if (!data.template_name) {
        return notifyError('Name is required');
      }
      if (!templateJson) {
        return notifyError('Json file is required');
      }
      if (!data.category) {
        return notifyError('Category is required');
      }
      if (!tags.length) {
        return notifyError('Tags are required');
      }

      const template_data = {
        img: templateImg,
        json_file: templateJson,
        name: data?.template_name,
        selected_plan: selectedPlan,
        template_type: templateType,
        template_price: data?.template_price,
        tags: tags,
        category: data?.category
      };

      const formData = new FormData();

      formData.append('image', template_data.img);
      formData.append('json_file', template_data.json_file);
      formData.append('name', template_data.name);
      formData.append('selected_plan', template_data.selected_plan);
      formData.append('template_type', template_data.template_type);
      formData.append('template_price', template_data.template_price);
      template_data.tags.forEach(tag => {
        formData.append('tags[]', tag); // Use 'tags[]' to indicate array (common convention)
      });
      formData.append('category', template_data.category);

      const res = await addTemplate(formData);
      if ('error' in res) {
        if ('data' in res.error!) {
          const errorData = res.error.data as { message?: string; errors?: { field: string; message: string }[] };
          if (errorData.errors && Array.isArray(errorData.errors)) {
            const errorMessage = errorData.errors.map(err => err.message)[0]; // .join(', ');
            return notifyError(errorMessage);
          }
          if (typeof errorData.message === 'string') {
            return notifyError(errorData.message);
          }
        }
      } else {
        notifySuccess('Template added successfully');
        setIsSubmitted(true);
        reset();
        setTags([]);
        setTemplateChildren([]);
        setTemplateImg(null);
      }
    } catch (error) {
      console.log(error);
      notifyError('Something went wrong');
    }
  };

  //handle Submit edit Template
  const handleSubmitEditTemplate = async (data: any, id: string) => {
    try {
      const template_data = {
        img: templateImg,
        json_file: templateJson,
        name: data?.name || '',
        selected_plan: selectedPlan,
        template_type: templateType,
        template_price: data?.template_price,
        tags: tags,
        category: data?.category
      };

      const formData = new FormData();

      formData.append('image', template_data.img as Blob);
      formData.append('json_file', template_data.json_file);
      formData.append('name', template_data.name);
      formData.append('selected_plan', template_data.selected_plan);
      formData.append('template_type', template_data.template_type);
      formData.append('template_price', template_data.template_price);
      template_data.tags.forEach(tag => {
        formData.append('tags[]', tag); // Use 'tags[]' to indicate array (common convention)
      });
      formData.append('category', template_data.category);

      const res = await editTemplate({ id, formData });
      if ('error' in res) {
        if ('data' in res.error!) {
          const errorData = res.error.data as { message?: string; errors?: { field: string; message: string }[] };
          if (errorData.errors && Array.isArray(errorData.errors)) {
            const errorMessage = errorData.errors.map(err => err.message)[0]; // .join(', ');
            return notifyError(errorMessage);
          }
          if (typeof errorData.message === 'string') {
            return notifyError(errorData.message);
          }
        }
      } else {
        notifySuccess('Template update successfully');
        router.push(`/${locale}/dashboard/template/template-list`);
        setIsSubmitted(true);
        reset();
      }
    } catch (error) {
      console.log(error);
      notifyError('Something went wrong');
    }
  };

  return {
    register,
    handleSubmit,
    setValue,
    errors,
    control,
    templateImg,
    setTemplateImg,
    templateJson,
    setTemplateJson,
    name,
    setName,
    templateChildren,
    setTemplateChildren,
    handleSubmitTemplate,
    addTemplateLoading,
    error,
    isSubmitted,
    handleSubmitEditTemplate,
    editTemplateLoading,
    selectedPlan,
    setSelectedPlan,
    templateType,
    setTemplateType,
    tags,
    setTags
  };
};

export default useTemplateSubmit;
