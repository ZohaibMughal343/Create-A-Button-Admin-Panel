'use client';
import React from 'react';
import Image from 'next/image';
import SmClose from '@/@core/svg/smClose';
import upload_default from '@/assets/Icons/upload.png';

type IPropType = {
  file: { url: string };
  inputRef?: React.RefObject<HTMLInputElement>;
  setImgUrl: React.Dispatch<React.SetStateAction<string>>;
  setImage: React.Dispatch<React.SetStateAction<File | null>>;
  isCenter?: boolean;
  setValue?: (field: string, value: string) => void;
};

const UploadImage = ({ file, inputRef, setImgUrl, setImage, setValue, isCenter = false }: IPropType) => {
  return (
    <>
      {file.url && (
        <div className={`flex flex-row flex-wrap ${isCenter ? 'items-center justify-center' : ''}`}>
          <div className='relative'>
            <Image
              className='inline-flex border rounded-md border-gray6 w-24 max-h-24 p-2'
              src={file.url}
              alt='productImg'
              width={100}
              height={100}
            />
            <button
              onClick={() => {
                setImgUrl('');
                setImage(null);
                inputRef && inputRef.current && (inputRef.current.value = '');
                setValue && setValue('product_category_name', '');
              }}
              type='button'
              className='absolute -top-4 -right-3 text-red-500 focus:outline-none'
            >
              <SmClose />
            </button>
          </div>
        </div>
      )}
      {!file.url && (
        <div className={`flex flex-row flex-wrap ${isCenter ? 'items-center justify-center' : ''}`}>
          <div className='relative'>
            <Image
              className='inline-flex border rounded-md border-gray6 w-24 max-h-24 p-2'
              src={upload_default}
              alt='productImg'
              width={100}
              height={100}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default UploadImage;
