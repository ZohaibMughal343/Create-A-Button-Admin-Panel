// import { useUploadImageMutation } from '@/redux-store/services/cloudinary';

const useUploadImage = () => {
  // const [uploadImage, { data: uploadData, isError, isLoading, error }] = useUploadImageMutation();

  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    setImage: React.Dispatch<React.SetStateAction<File | null>>,
    setImagePreviewUrl: React.Dispatch<React.SetStateAction<string>>
  ) => {
    if (e.target && e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setImage(file);

      // Generate local preview URL
      const previewUrl = URL.createObjectURL(file);
      setImagePreviewUrl(previewUrl);
    }
  };

  return { handleImageUpload };
};

export default useUploadImage;
