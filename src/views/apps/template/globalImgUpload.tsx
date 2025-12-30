'use client';
import Image from 'next/image';
import { Button } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import UploadImage from './uploadImage';
import useUploadImage from '@/hooks/useUploadImg';
import Loading from '@/components/common/loading';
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
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string>('');
  const { handleImageUpload } = useUploadImage();

  const hiddenFileInputRef = useRef<HTMLInputElement>(null);
  const upload_img = imagePreviewUrl ? (
    <UploadImage
      file={{
        url: imagePreviewUrl
      }}
      inputRef={hiddenFileInputRef}
      isCenter={true}
      setImgUrl={setImagePreviewUrl}
      setImage={setImage}
      setValue={setValue}
    />
  ) : (
    <Image src={upload_default} alt='upload-img' width={100} height={91} />
  );

  useEffect(() => {
    if (default_img) {
      setImagePreviewUrl(default_img);
    }
  }, [default_img, setImagePreviewUrl]);

  return (
    <div className='mb-6'>
      <p className='mb-2 text-base'>Upload Image</p>
      <div className='text-center'>
        {isSubmitted ? <Image src={upload_default} alt='upload-img' width={100} height={91} /> : upload_img}
      </div>
      <span className='text-tiny text-center w-full inline-block mb-3'>
        (Only png* jpg* jpeg* webp/ will be accepted)
      </span>
      <div className=''>
        <input
          ref={hiddenFileInputRef}
          onChange={event => handleImageUpload(event, setImage, setImagePreviewUrl)}
          type='file'
          name='image'
          id='categoryImage'
          className='hidden'
          accept='image/jpg, image/png, image/jpeg'
        />
        <label htmlFor='categoryImage'>
          <Button variant='outlined' component='span' className='w-full'>
            Upload Image
          </Button>
        </label>
      </div>
    </div>
  );
};

export default GlobalImgUpload;
