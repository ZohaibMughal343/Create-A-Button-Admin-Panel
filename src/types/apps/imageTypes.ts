export interface IImageItem {
  _id: string;
  image: string;
  image_name: string;
  image_tags: string[];
  // public_id: string;
  createdAt: string;
  updatedAt: string;
}

export interface ImageResponse {
  success: boolean;
  imageGallary: IImageItem[];
}

export interface IAddImage {
  image: string;
  image_name: string;
  image_tags: string[];
}

export interface ImageRes {
  _id: string;
  image: string;
  image_name: string;
  image_tags: string[];
  // public_id: string;
  createdAt: string;
  updatedAt: string;
}

export interface IAddImageResponse {
  status: string;
  message: string;
  data: ImageRes;
}

export interface IImageDeleteRes {
  success?: boolean;
  message?: string;
}
