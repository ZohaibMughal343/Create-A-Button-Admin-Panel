// types/apps/shipmentTypes.ts

export interface IAddress {
    name: string;
    company?: string;
    street1: string;
    street2?: string;
    city: string;
    state?: string;
    zip: string;
    country?: string;
    phone?: string;
    email?: string;
    residential?: boolean;
}

export interface IParcel {
    length?: number;
    width?: number;
    height?: number;
    weight: number;
    predefined_package?: string;
}

export interface ISelectedRate {
    rate_id?: string;
    carrier?: string;
    service?: string;
    shipment_cost?: number;
    currency?: string;
    estimated_days?: number;
    list_rate?: number;
}

export interface IInsurance {
    amount?: number;
    provider?: string;
}

export type ShipmentStatus =
    | 'pending_label'
    | 'rates_fetched'
    | 'label_purchased'
    | 'in_transit'
    | 'delivered'
    | 'failed'
    | 'voided'
    | 'refunded';

export interface Shipment {
    _id?: string;
    order: string;
    status: ShipmentStatus;
    easypost_shipment_id?: string;
    easypost_tracker_id?: string;
    from_address?: IAddress;
    to_address: IAddress;
    return_address?: IAddress;
    parcels: IParcel[];
    selected_rate?: ISelectedRate;
    tracking_number?: string;
    tracking_url?: string;
    label_png_url?: string;
    label_pdf_url?: string;
    label_zpl_url?: string;
    label_format?: 'PDF' | 'ZPL' | 'PNG';
    label_file?: string;
    insurance?: IInsurance;
    easypost_shipment_object?: Record<string, any>;
    easypost_rate_object?: Record<string, any>;
    easypost_label_object?: Record<string, any>;
    notes?: string;
    is_test?: boolean;
    createdAt?: string;
    updatedAt?: string;
}

export interface ICreateShipmentPayload {
    order: string;
    to_address: IAddress;
    from_address?: IAddress;
    parcels: IParcel[];
    notes?: string;
}

export interface IGetShipmentsRes {
    success: boolean;
    data: Shipment[];
}

export interface IGetShipmentRes {
    success: boolean;
    data: Shipment;
}

export interface IUpdateShipmentStatusRes {
    success: boolean;
    message: string;
    data: Shipment;
}