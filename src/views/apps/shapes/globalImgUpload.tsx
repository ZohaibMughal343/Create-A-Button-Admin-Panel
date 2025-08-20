'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Button } from '@mui/material';
import UploadImage from './uploadImage';
import useUploadSvg from '@/hooks/useUploadSvg';
import upload_default from '@/assets/Icons/upload.png';

// prop type
type IPropType = {
  setImage: React.Dispatch<React.SetStateAction<File | null>>;
  isSubmitted: boolean;
  default_img?: string;
  image?: File | null;
  setIsSubmitted?: React.Dispatch<React.SetStateAction<boolean>>;
};

const GlobalImgUpload = ({ setImage, isSubmitted, default_img, image, setIsSubmitted, setValue }: IPropType) => {
  const [shapePreviewUrl, setShapePreviewUrl] = useState<string>('');
  const { handleShapeUpload } = useUploadSvg();

  const upload_img = shapePreviewUrl ? (
    <UploadImage
      file={{
        url: shapePreviewUrl
      }}
      isCenter={true}
      setImgUrl={setShapePreviewUrl}
      setImage={setImage}
      setValue={setValue}
    />
  ) : (
    <Image src={upload_default} alt='upload-img' width={100} height={91} />
  );

  useEffect(() => {
    if (default_img) {
      setShapePreviewUrl(default_img);
    }
  }, [default_img, setShapePreviewUrl]);

  return (
    <div className='mb-6'>
      <p className='mb-2 text-base'>Upload Image</p>
      <div className='text-center'>
        {isSubmitted ? <Image src={upload_default} alt='upload-img' width={100} height={91} /> : upload_img}
      </div>
      <div className=''>
        <input
          onChange={event => handleShapeUpload(event, setImage, setShapePreviewUrl)}
          type='file'
          name='image'
          id='shapeImage'
          className='hidden'
        />
        <label htmlFor='shapeImage'>
          <Button variant='outlined' component='span' className='w-full'>
            Upload Shape
          </Button>
        </label>
      </div>
    </div>
  );
};

export default GlobalImgUpload;
