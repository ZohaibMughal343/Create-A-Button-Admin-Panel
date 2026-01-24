'use client';
import React, { useEffect, useRef, useState } from 'react';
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
  const [elementPreviewUrl, setElementPreviewUrl] = useState<string>('');
  const { handleElementUpload } = useUploadSvg();

  const hiddenFileInputRef = useRef<HTMLInputElement>(null);
  const upload_img = elementPreviewUrl ? (
    <UploadImage
      file={{
        url: elementPreviewUrl
      }}
      inputRef={hiddenFileInputRef}
      isCenter={true}
      setImgUrl={setElementPreviewUrl}
      setImage={setImage}
      setValue={setValue}
    />
  ) : (
    <Image src={upload_default} alt='upload-img' width={100} height={91} />
  );

  useEffect(() => {
    if (default_img) {
      setElementPreviewUrl(default_img);
    }
  }, [default_img, setElementPreviewUrl]);

  return (
    <div className='mb-6'>
      <p className='mb-2 text-base'>Upload Image</p>
      <div className='text-center'>
        {isSubmitted ? <Image src={upload_default} alt='upload-img' width={100} height={91} /> : upload_img}
      </div>
      <span className='text-tiny text-center w-full inline-block mb-3'>(Only SVG Image Type will be accepted.)</span>
      <div className=''>
        <input
          ref={hiddenFileInputRef}
          onChange={event => handleElementUpload(event, setImage, setElementPreviewUrl)}
          type='file'
          name='image'
          id='elementImage'
          className='hidden'
          accept='.svg'
        />
        <label htmlFor='elementImage'>
          <Button variant='outlined' component='span' className='w-full'>
            Upload Element
          </Button>
        </label>
      </div>
    </div>
  );
};

export default GlobalImgUpload;
