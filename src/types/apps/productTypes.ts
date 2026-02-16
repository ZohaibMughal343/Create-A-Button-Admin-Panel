export interface IProduct {
  tags: string[] | undefined;
  // sku: string;
  title: string;
  // parent: string;
  // children: string;
  // tags: string[];
  image: File | null;
  originalPrice: number;
  price: number;
  discount?: number;
  // relatedImages: string[];
  backType: {
    _id?: string;
    name: string;
    price: number;
  }[];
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
  stock: number;
  // colors: string[];
  sizes: {
    _id?: string;
    name: string;
    size: number;
    price: number;
    productWidth: number;
    productHeight: number;
    outerScaleFactorInches: number;
    innerScaleFactorInches: number;
  }[];
  type?: string;
  itemInfo?: string;
  status?: string;
}

export interface ProductResponse {
  success: boolean;
  data: IProduct[];
}

// IAddProduct
export interface IAddProduct extends IProduct {
  tags: string[] | undefined;
  // sku: string;
  title: string;
  // parent: string;
  // children: string;
  // tags: string[];
  image: File | null;
  originalPrice: number;
  price: number;
  discount?: number;
  // relatedImages: string[];
  backType: {
    name: string;
    price: number;
  }[];
  description: string;
  // brand: {
  //   name:string;
  //   id:string;
  // };
  category: {
    name: string;
    id: string;
  };
  canvas_shape: 'circle' | 'square' | 'triangle';
  unit: string;
  stock: number;
  // colors: string[];
  sizes: {
    name: string;
    size: number;
    price: number;
    productWidth: number;
    productHeight: number;
    outerScaleFactorInches: number;
    innerScaleFactorInches: number;
  }[];
  type?: string;
  itemInfo?: string;
  status?: string;
}

export interface IProductDeleteRes {
  success?: boolean;
  message?: string;
}
