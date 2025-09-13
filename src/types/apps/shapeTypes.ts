export interface IShapeItem {
  _id: string;
  shape: string;
  shape_name: string;
  shape_file: string;
  shape_tags: string[];
  public_id: string;
  createdAt: string;
  updatedAt: string;
}

export interface ShapeResponse {
  success: boolean;
  shape: IShapeItem[];
}

export interface IAddShape {
  shape: string;
  shape_name: string;
}

export interface ShapeRes {
  _id: string;
  shape: string;
  shape_name: string;
  shape_file: string;
  shape_tags: string[];
  public_id: string;
  createdAt: string;
  updatedAt: string;
  shapeCategoryId: string | undefined;
}

export interface IAddShapeResponse {
  status: string;
  message: string;
  data: ShapeRes;
}

export interface IShapeDeleteRes {
  success?: boolean;
  message?: string;
}
