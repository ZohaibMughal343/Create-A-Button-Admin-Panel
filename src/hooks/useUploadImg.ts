// import { useUploadImageMutation } from '@/redux-store/services/cloudinary';
import { notifyError } from '@/utils/toast';

const useUploadImage = () => {
  // const [uploadImage, { data: uploadData, isError, isLoading, error }] = useUploadImageMutation();

  const isImageExtension = (fileName: string) => {
    return (
      fileName.toLowerCase().endsWith('.jpg') ||
      fileName.toLowerCase().endsWith('.png') ||
      fileName.toLowerCase().endsWith('.jpeg')
    );
  };
  const isValidatedImageFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files![0];

    if (!['image/jpeg', 'image/jpg', 'image/png'].includes(file.type)) {
      notifyError('Invalid file type. Please upload a JPG, PNG or JPEG image.');
      event.target.value = '';
      return false;
    }
    if (!isImageExtension(file.name)) {
      notifyError('Invalid file type. Please upload a JPG, PNG or JPEG image.');
      event.target.value = '';
      return false;
    }
    return true;
  };

  const handleImageUpload = async (
    event: React.ChangeEvent<HTMLInputElement>,
    setImage: React.Dispatch<React.SetStateAction<File | null>>,
    setImagePreviewUrl: React.Dispatch<React.SetStateAction<string>>
  ) => {
    if (event.target && event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];

      const isValidated = isValidatedImageFile(event);
      if (!isValidated) return;

      setImage(file);

      // Generate local preview URL
      const previewUrl = URL.createObjectURL(file);
      setImagePreviewUrl(previewUrl);
    }
  };

  return { handleImageUpload };
};

export default useUploadImage;
