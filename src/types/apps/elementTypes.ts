export interface IElementItem {
  _id: string;
  element: string;
  element_name: string;
  element_file: string;
  element_tags: string[];
  public_id: string;
  createdAt: string;
  updatedAt: string;
}

export interface ElementResponse {
  success: boolean;
  element: IElementItem[];
}

export interface IAddElement {
  element: string;
  element_name: string;
}

export interface ElementRes {
  _id: string;
  element: string;
  element_name: string;
  element_file: string;
  element_tags: string[];
  public_id: string;
  createdAt: string;
  updatedAt: string;
  elementCategoryId: string | undefined;
}

export interface IAddElementResponse {
  status: string;
  message: string;
  data: ElementRes;
}

export interface IElementDeleteRes {
  success?: boolean;
  message?: string;
}
