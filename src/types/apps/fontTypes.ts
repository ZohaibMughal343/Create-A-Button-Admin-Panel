export interface IFontItem {
  _id: string;
  font_name: string;
  font_file: string;
  font_tags: string[];
  font: string;
  public_id: string;
  createdAt: string;
  updatedAt: string;
}

export interface FontResponse {
  success: boolean;
  font: IFontItem[];
}

export interface IAddFont {
  font_name: string;
  font: string;
}

export interface FontRes {
  _id: string;
  font_name: string;
  font_file: string;
  font_tags: string[];
  font: string;
  public_id: string;
  createdAt: string;
  updatedAt: string;
}

export interface IAddFontResponse {
  status: string;
  message: string;
  font: FontRes;
}

export interface IFontDeleteRes {
  success?: boolean;
  message?: string;
}
