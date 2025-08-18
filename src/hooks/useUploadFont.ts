// import { useUploadJsonMutation } from '@/redux-store/services/cloudinary';

const useUploadFont = () => {
  //   const [uploadJson, { data: uploadJsonData, isError, isLoading, error }] = useUploadFontMutation();

  const handleFontUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    setFont: React.Dispatch<React.SetStateAction<File | null>>
  ) => {
    if (e.target && e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      //   const formData = new FormData();
      //   formData.append('json_file', file);
      //   uploadJson(formData);
      setFont(file);
    }
  };

  return { handleFontUpload /* uploadJsonData, isError, isLoading, error */ };
};

export default useUploadFont;
