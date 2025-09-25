export interface IProduct {
  tags: string[] | undefined;
  sku: string;
  title: string;
  // parent: string;
  // children: string;
  // tags: string[];
  image: File | null;
  originalPrice: number;
  price: number;
  discount?: number;
  // relatedImages: string[];
  backType: { name: string; price: number }[];
  description: string;
  // brand: {
  //   name:string;
  //   id:string;
  // };
  category: {
    name: string;
    id: string;
  };
  unit: string;
  quantity: number;
  // colors: string[];
  sizes: { name: string; price: number; productSize: string }[];
  type?: string;
  itemInfo?: string;
  status?: string;
}

export interface ProductResponse {
  success: boolean;
  data: IProduct[];
}

// IAddProduct
export interface IAddProduct {
  tags: string[] | undefined;
  sku: string;
  title: string;
  // parent: string;
  // children: string;
  // tags: string[];
  image: File | null;
  originalPrice: number;
  price: number;
  discount?: number;
  // relatedImages: string[];
  backType: { name: string; price: number }[];
  description: string;
  // brand: {
  //   name:string;
  //   id:string;
  // };
  category: {
    name: string;
    id: string;
  };
  canvas_shape: 'circule' | 'rectangle' | 'triangle';
  unit: string;
  quantity: number;
  // colors: string[];
  sizes: { name: string; price: number; productSize: string }[];
  type?: string;
  itemInfo?: string;
  status?: string;
}

export interface IProductDeleteRes {
  success?: boolean;
  message?: string;
}
