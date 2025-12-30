// import { useUploadImageMutation } from '@/redux-store/services/cloudinary';
import { notifyError } from "@/utils/toast"

const useUploadSvg = () => {
  // const [uploadImage, { data: uploadData, isError, isLoading, error }] = useUploadImageMutation();

  const isValidatedSvgFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files![0];

    if (file.type !== 'image/svg+xml') {
      notifyError('Element must be a valid SVG image URL');
      event.target.value = '';
      return false;
    }
    if (!file.name.toLowerCase().endsWith('.svg')) {
      notifyError('Element must be a valid SVG image URL');
      event.target.value = '';
      return false;
    }
    return true;
  }

  const handleElementUpload = async (
    event: React.ChangeEvent<HTMLInputElement>,
    setImage: React.Dispatch<React.SetStateAction<File | null>>,
    setImagePreviewUrl: React.Dispatch<React.SetStateAction<string>>
  ) => {
    if (event.target && event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];

      const isValidated = isValidatedSvgFile(event);
      if (!isValidated) return;

      setImage(file);

      // Generate local preview URL
      const previewUrl = URL.createObjectURL(file);
      setImagePreviewUrl(previewUrl);
    }
  };

  return { handleElementUpload };
};

export default useUploadSvg;
