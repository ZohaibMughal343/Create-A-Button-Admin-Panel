/** Quantity range with base price and discount for a button size */
export interface QuantityRange {
  minQuantity: number;
  maxQuantity: number;
  basePrice: number;
  discountPercent: number;
}

/** Button size config: fixed size + dimensions + quantity-based pricing tiers */
export interface ButtonSizeConfig {
  _id?: string;
  size: number;
  productWidth: number;
  productHeight: number;
  outerScaleFactorInches: number;
  innerScaleFactorInches: number;
  quantityRanges: QuantityRange[];
}

export const BUTTON_SIZES = [1.0, 1.25, 2.25, 2.5, 3.0] as const;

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
  // stock: number;
  // colors: string[];
  sizes: ButtonSizeConfig[];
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
  // stock: number;
  // colors: string[];
  sizes: ButtonSizeConfig[];
  type?: string;
  itemInfo?: string;
  status?: string;
}

export interface IProductDeleteRes {
  success?: boolean;
  message?: string;
}
