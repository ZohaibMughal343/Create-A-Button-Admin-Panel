import React, { useEffect } from 'react';
import Loading from '@/components/common/loading';
import useUploadFont from '@/hooks/useUploadFont';

// prop type
type IPropType = {
  setFont: React.Dispatch<React.SetStateAction<File | null>>;
  isSubmitted: boolean;
  default_font?: string;
  font?: File | null;
  setIsSubmitted?: React.Dispatch<React.SetStateAction<boolean>>;
};

const GlobalFontUpload = ({ setFont, isSubmitted, default_font, font, setIsSubmitted }: IPropType) => {
  const { handleFontUpload /* uploadFontData, isError, isLoading  */ } = useUploadFont();
  // const showDefaultImage = !uploadFontData && !isLoading && !isError && default_font;
  const upload_file = font ? (
    <div className='text-center'>
      <p className='text-sm text-gray-600'>{font.name}</p>
    </div>
  ) : default_font ? (
    <div className='text-center'>
      <p className='text-sm text-gray-600'>{default_font}</p>
    </div>
  ) : null;

  return (
    <div className='mb-6'>
      <p className='mb-2 text-base'>Upload Font File</p>
      <div className=''>
        <input
          onChange={e => handleFontUpload(e, setFont)}
          type='file'
          name='font_file'
          id='font_file'
          className='hidden'
          accept='.ttf'
        />
        <label
          htmlFor='font_file'
          className='text-tiny w-full inline-block py-1 px-4 rounded-md border border-gray6 text-center hover:cursor-pointer hover:bg-theme hover:text-white hover:border-theme transition'
        >
          Upload Font File
        </label>
      </div>
      <span className='text-tiny text-center w-full inline-block mt-2'>(Only TTF Font Type will be accepted.)</span>
      <div className='text-center'>
        <p className='text-xs text-gray-600 w-full break-words text-center'>{upload_file}</p>
      </div>
    </div>
  );
};

export default GlobalFontUpload;
