export interface ITemplateItem {
  _id: string;
  userId: {
    _id: string;
    name: string;
    email: string;
  };
  templateCategoryId: string | undefined;
  templateJson: string | undefined;
  templateThumbnail: string | undefined;
  templateName: string | undefined;
  templateCategory: string | undefined;
  selectedPlan: string;
  templateTags: string[] | undefined;
  public_id: string | undefined;
  createdAt: string;
  updatedAt: string;
}

export interface TemplateResponse {
  data: any;
  success: boolean;
  result: ITemplateItem[];
}

export interface IAddTemplate {
  img?: string;
  json_file: string;
  name: string;
  category: string;
  selected_plan: string;
  tags: any;
}

export interface TemplateRes {
  _id: string;
  userId: string;
  templateCategoryId: string | undefined;
  templateJson: string | undefined;
  templateThumbnail: string | undefined;
  templateName: string | undefined;
  templateCategory: string | undefined;
  selectedPlan: string;
  templateTags: string[] | undefined;
  public_id: string | undefined;
  createdAt: string;
  updatedAt: string;
}

export interface IAddTemplateResponse {
  status: string;
  message: string;
  data: TemplateRes;
  tags: any[];
}

export interface ITemplateDeleteRes {
  success?: boolean;
  message?: string;
}
