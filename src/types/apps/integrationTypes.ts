export interface IIntegrationItem {
  id: string;
  apiKeyName: string;
  apiKeyUrl: string;
  apiKeyType: 'icon' | 'font' | 'photo' | 'other';
  createdAt: string;
  updatedAt: string;
}

export interface IntegrationResponse {
  success: boolean;
  message: string;
  result: IIntegrationItem[];
}

export interface IAddIntegration {
  apiKeyName: string;
  apiKeyUrl: string;
  apiKeyType: 'icon' | 'font' | 'photo' | 'other';
}

export interface IntegrationRes {
  id: string;
  apiKeyName: string;
  apiKeyUrl: string;
  apiKeyType: 'icon' | 'font' | 'photo' | 'other';
  createdAt: string;
  updatedAt: string;
}

export interface IAddIntegrationResponse {
  message: string;
  data: IntegrationRes;
}

export interface IIntegrationDeleteRes {
  success?: boolean;
  message?: string;
}
