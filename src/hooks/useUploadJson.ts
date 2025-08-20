// import { useUploadJsonMutation } from '@/redux-store/services/cloudinary'

const useUploadJson = () => {
  // const [uploadJson, { data: uploadJsonData, isError, isLoading, error }] = useUploadJsonMutation()

  const handleJsonFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    setJsonFile: React.Dispatch<React.SetStateAction<File | null>>,
    setJsonFilePreviewUrl: React.Dispatch<React.SetStateAction<string>>
  ) => {
    if (e.target && e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      // const formData = new FormData();
      // formData.append('json_file', file);
      setJsonFile(file);

      // Generate local preview URL
      const previewUrl = URL.createObjectURL(file);
      setJsonFilePreviewUrl(previewUrl);
    }
  };

  return { handleJsonFileUpload /* uploadJsonData, isError, isLoading, error */ };
};

export default useUploadJson;
