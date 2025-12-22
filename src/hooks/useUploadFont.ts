// import { useUploadJsonMutation } from '@/redux-store/services/cloudinary';
import { notifyError } from "@/utils/toast";

const ALLOWED_FONT_TYPES = ["ttf"]; // extendable list

const getFileExtension = (fileName: string) => {
  return fileName.split(".").pop()?.toLowerCase() || "";
};

const isValidFontFile = (file: File) => {
  const ext = getFileExtension(file.name);
  return ALLOWED_FONT_TYPES.includes(ext);
};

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

      if (!isValidFontFile(file)) {
        return notifyError(`Font must be a ${ALLOWED_FONT_TYPES.join(", ")} font`);
      }
      setFont(file);
    }
  };

  return { handleFontUpload /* uploadJsonData, isError, isLoading, error */ };
};

export default useUploadFont;
