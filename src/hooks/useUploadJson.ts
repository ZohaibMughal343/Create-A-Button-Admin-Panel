// import { useUploadJsonMutation } from '@/redux-store/services/cloudinary'
import { notifyError } from '@/utils/toast';

const useUploadJson = () => {
  // const [uploadJson, { data: uploadJsonData, isError, isLoading, error }] = useUploadJsonMutation()

  const isValidatedJsonFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files![0];

    if (file.type !== 'application/json') {
      notifyError('Invalid file type. Please upload a JSON file.');
      event.target.value = '';
      return false;
    }
    if (!file.name.toLowerCase().endsWith('.json')) {
      notifyError('Invalid file type. Please upload a JSON file.');
      event.target.value = '';
      return false;
    }
    return true;
  };

  const handleJsonFileUpload = async (
    event: React.ChangeEvent<HTMLInputElement>,
    setJsonFile: React.Dispatch<React.SetStateAction<File | null>>,
    setJsonFilePreviewUrl: React.Dispatch<React.SetStateAction<string>>
  ) => {
    if (event.target && event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];

      const isValidated = isValidatedJsonFile(event);
      if (!isValidated) return;

      setJsonFile(file);

      // Generate local preview URL
      const previewUrl = URL.createObjectURL(file);
      setJsonFilePreviewUrl(previewUrl);
    }
  };

  return { handleJsonFileUpload /* uploadJsonData, isError, isLoading, error */ };
};

export default useUploadJson;
