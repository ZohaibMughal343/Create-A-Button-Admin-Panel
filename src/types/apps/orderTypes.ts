import { IProduct } from './productTypes';

// user
interface IUser {
  _id: string;
  name: string;
  email: string;
  password?: string;
  imageURL?: string;
  role: string;
  status: string;
  reviews?: string[];
  createdAt: string;
  updatedAt: string;
}

type StatusType = "delivered" | "pending" | "processing" | "cancel";

export interface Order {
  size: string;
  _id: string;
  orderId: string;
  user?: IUser;
  cart: {
    _id?: string;
    title: string;
    orderQuantity: number;
    productId: string;
    price: number;
    originalPrice: number;
    backType: string;
    size: string;
    productWidth: number;
    productHeight: number;
  }[];
  name: string;
  address: string;
  email: string;
  contact: string;
  city: string;
  country: string;
  zipCode: string;
  subTotal: number;
  shippingCost: number;
  discount?: number;
  totalAmount: number;
  shippingOption: string;
  paymentMethod: string;
  image?: IImage;
  paymentStatus: string;
  orderNote?: string;
  invoice: number;
  status: StatusType;
  createdAt?: string;
  updatedAt?: string;
}

export interface IImage {
  url: string;
}

export interface IOrderAmounts {
  todayOrderAmount: number;
  yesterdayOrderAmount: number;
  monthlyOrderAmount: number;
  totalOrderAmount: number;
  todayCardPaymentAmount: number;
  todayCashPaymentAmount: number;
  yesterDayCardPaymentAmount: number;
  yesterDayCashPaymentAmount: number;
}

export interface IOrdersReport {
  success: boolean;
  orders: number[];
  message: string;
}

export interface ISalesReport {
  success: boolean;
  weekStart: string;
  weekEnd: string;
  totalSales: number[];
}

export interface IMostSellingCategory {
  categoryData: {
    _id: string;
    count: number;
  }[];
}

// I Dashboard Recent Orders
export interface IOrder {
  _id: string;
  user: string;
  name: string;
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: string;
  status: StatusType;
  createdAt: string;
  updatedAt: string;
  invoice: number;
}

export interface IDashboardRecentOrders {
  orders: IOrder[];
  totalOrder: number;
}

// get all orders type
export interface IGetAllOrdersRes {
  success: boolean;
  data: Order[];
}
// get all orders type
export interface IUpdateStatusOrderRes {
  success: boolean;
  message: string;
}
