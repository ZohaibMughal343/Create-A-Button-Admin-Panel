import React, { useEffect, useState } from 'react';
import useUploadJson from '@/hooks/useUploadJson';

// prop type
type IPropType = {
  setJson: React.Dispatch<React.SetStateAction<File | null>>;
  isSubmitted: boolean;
  default_json?: string;
  jsonFile?: string;
  setIsSubmitted?: React.Dispatch<React.SetStateAction<boolean>>;
};

const GlobalJsonUpload = ({ setJson, isSubmitted, default_json, jsonFile, setIsSubmitted }: IPropType) => {
  const [jsonFilePreviewUrl, setJsonFilePreviewUrl] = useState<string>('');
  const { handleJsonFileUpload } = useUploadJson();
  const showDefaultjsonFile = default_json;

  const upload_json = jsonFile ? (
    <div className='text-center'>
      <p className='text-sm text-gray-600'>{jsonFile}</p>
    </div>
  ) : jsonFilePreviewUrl ? (
    <div className='text-center'>
      <p className='text-sm text-gray-600'>{jsonFilePreviewUrl}.json</p>
    </div>
  ) : null;

  useEffect(() => {
    if (default_json) {
      setJsonFilePreviewUrl(default_json);
    }
  }, [default_json]);

  return (
    <div className='mb-6'>
      <p className='mb-2 text-base'>Upload Json File</p>

      <div className=''>
        <input
          onChange={event => handleJsonFileUpload(event, setJson, setJsonFilePreviewUrl)}
          type='file'
          name='json_file'
          id='json_file'
          className='hidden'
          accept='.json'
        />
        <label
          htmlFor='json_file'
          className='text-tiny w-full inline-block py-1 px-4 rounded-md border border-gray6 text-center hover:cursor-pointer hover:bg-theme hover:text-white hover:border-theme transition'
        >
          Upload Json File
        </label>
      </div>
      <div className='text-center'>
        <p className='text-sm text-gray-600 w-96 break-words text-start'>{default_json}</p>
      </div>
    </div>
  );
};

export default GlobalJsonUpload;
