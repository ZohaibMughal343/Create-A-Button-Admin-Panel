'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useParams, useRouter } from 'next/navigation';
import { IAddProduct, ButtonSizeConfig, BUTTON_SIZES } from '@/types/apps/productTypes';
import { notifyError, notifySuccess } from '@/utils/toast';
import { useAddProductMutation, useEditProductMutation } from '@/redux-store/services/product';

type IBCType = {
  name: string;
  id: string;
};

const useProductSubmit = () => {
  const [img, setImg] = useState<File | null>(null);
  const [relatedImages, setRelatedImages] = useState<string[]>([]);
  const [backType, setbackType] = useState<{ name: string; price: number }[]>([{ name: '', price: 0 }]);
  const defaultSizes: ButtonSizeConfig[] = BUTTON_SIZES.map(size => ({
    size,
    productWidth: 0,
    productHeight: 0,
    price: 0,
    outerScaleFactorInches: 0,
    innerScaleFactorInches: 0,
    quantityRanges: [{ minQuantity: 0, maxQuantity: 0, basePrice: 0, discountPercent: 0 }]
  }));
  const [sizes, setSizes] = useState<ButtonSizeConfig[]>(defaultSizes);
  const [canvasElement, setCanvasElement] = useState<'circle' | 'square' | 'triangle'>('circle');
  const [brand, setBrand] = useState<IBCType>({ name: '', id: '' });
  const [category, setCategory] = useState<IBCType>({ name: '', id: '' });
  // const [parent, setParent] = useState<string>('');
  // const [children, setChildren] = useState<string>('');
  const [tags, setTags] = useState<string[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const router = useRouter();

  const { lang: locale } = useParams();

  // useAddProductMutation
  const [addProduct, { data: addProductData, isError, isLoading: addProductLoading }] = useAddProductMutation();
  // useAddProductMutation
  const [editProduct, { data: editProductData, isError: editErr, isLoading: editProductLoading }] =
    useEditProductMutation();

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
    reset
  } = useForm();
  // resetForm

  // handle submit product
  const handleSubmitProduct = async (data: any) => {
    const formData = new FormData();

    // product data
    const productData: IAddProduct = {
      tags: undefined,
      // sku: data.sku,
      title: data.title,
      // parent: parent,
      // children: children,
      // tags: tags,
      image: img,
      originalPrice: Number(data.price),
      price: Number(data.price),
      discount: Number(data.discount),
      backType: backType,
      // relatedImages: relatedImages,
      description: data.description,
      // brand: brand,
      category: category,
      canvas_shape: canvasElement,
      unit: data.unit,
      // stock: Number(data.stock),
      // colors: colors,
      sizes: sizes
    };

    console.log(productData);

    // formData.append('sku', productData.sku);
    formData.append('title', productData.title);
    // formData.append('parent', productData.parent);
    if (productData.image) {
      formData.append('image', productData.image);
    }
    formData.append('originalPrice', productData.originalPrice.toString());
    formData.append('price', productData.price.toString());
    // formData.append('stock', productData.stock.toString());
    if (productData.discount !== undefined) {
      formData.append('discount', productData.discount.toString());
    }
    formData.append('backType', JSON.stringify(productData.backType));
    formData.append('description', productData.description);
    formData.append('category', JSON.stringify(productData.category));
    formData.append('canvas_shape', productData.canvas_shape);
    formData.append('unit', productData.unit);

    productData.sizes.forEach((item, index) => {
      formData.append(`sizes[${index}][size]`, `${item.size}`);
      formData.append(`sizes[${index}][productWidth]`, `${item.productWidth}`);
      formData.append(`sizes[${index}][productHeight]`, `${item.productHeight}`);
      formData.append(`sizes[${index}][price]`, `${item.price}`);
      formData.append(`sizes[${index}][price]`, `${item.price}`);
      formData.append(`sizes[${index}][outerScaleFactorInches]`, `${item.outerScaleFactorInches}`);
      formData.append(`sizes[${index}][innerScaleFactorInches]`, `${item.innerScaleFactorInches}`);
      formData.append(`sizes[${index}][quantityRanges]`, JSON.stringify(item.quantityRanges || []));
    });

    if (productData.tags) {
      formData.append('tags', JSON.stringify(productData.tags));
    }

    console.log('productData-------------------..>', productData);
    if (!img) {
      return notifyError('Product image is required');
    }
    if (!category.name) {
      return notifyError('Category is required');
    }
    if (Number(data.discount) > Number(data.price)) {
      return notifyError('Product price must be gether than discount');
    } else {
      const res = await addProduct(formData);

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
        notifySuccess('Product created successFully');
        setIsSubmitted(true);
        router.push(`/${locale}/dashboard/products/list`);
      }
    }
  };
  // handle edit product
  const handleEditProduct = async (data: any, id: string) => {
    console.log(data);
    const formData = new FormData();

    // product data
    const productData: IAddProduct = {
      // sku: data.sku,
      title: data.title,
      // parent: parent,
      // children: children,
      // tags: tags,
      image: img,
      originalPrice: Number(data.price),
      price: Number(data.price),
      discount: Number(data.discount),
      backType: backType,
      // relatedImages: relatedImages,
      description: data.description,
      // brand: brand,
      category: category,
      canvas_shape: canvasElement,
      unit: data.unit,
      // stock: Number(data.stock),
      // colors: colors,
      sizes: sizes,
      tags: undefined
    };

    console.log(productData);

    // formData.append('sku', productData.sku);
    formData.append('title', productData.title);
    // formData.append('parent', productData.parent);
    if (productData.image) {
      formData.append('image', productData.image);
    }
    formData.append('originalPrice', productData.originalPrice.toString());
    formData.append('price', productData.price.toString());
    // formData.append('stock', productData.stock.toString());
    if (productData.discount !== undefined) {
      formData.append('discount', productData.discount.toString());
    }
    formData.append('backType', JSON.stringify(productData.backType));
    formData.append('description', productData.description);
    formData.append('category', JSON.stringify(productData.category));
    formData.append('canvas_shape', productData.canvas_shape);
    formData.append('unit', productData.unit);

    productData.sizes.forEach((item, index) => {
      formData.append(`sizes[${index}][size]`, `${item.size}`);
      formData.append(`sizes[${index}][productWidth]`, `${item.productWidth}`);
      formData.append(`sizes[${index}][productHeight]`, `${item.productHeight}`);
      formData.append(`sizes[${index}][price]`, `${item.price}`);
      formData.append(`sizes[${index}][outerScaleFactorInches]`, `${item.outerScaleFactorInches}`);
      formData.append(`sizes[${index}][innerScaleFactorInches]`, `${item.innerScaleFactorInches}`);
      formData.append(`sizes[${index}][quantityRanges]`, JSON.stringify(item.quantityRanges || []));
    });

    if (productData.tags) {
      formData.append('tags', JSON.stringify(productData.tags));
    }

    console.log('productData-------------------..>', productData);
    if (Number(data.discount) > Number(data.price)) {
      return notifyError('Product price must be gether than discount');
    } else {
      const res = await editProduct({ id, formData });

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
        notifySuccess('Product created successFully');
        setIsSubmitted(true);
        router.push(`/${locale}/dashboard/products/list`);
      }
    }
  };

  return {
    img,
    setImg,
    // parent,
    brand,
    setBrand,
    category,
    setCategory,
    handleSubmitProduct,
    addProductLoading,
    handleEditProduct,
    editProductLoading,
    register,
    handleSubmit,
    errors,
    control,
    // setParent,
    // setChildren,
    setTags,
    setColors,
    setSizes,
    setRelatedImages,
    setbackType,
    setCanvasElement,
    canvasElement,
    tags,
    isSubmitted,
    backType,
    relatedImages,
    colors,
    sizes,
    reset,
    setValue
  };
};

export default useProductSubmit;
