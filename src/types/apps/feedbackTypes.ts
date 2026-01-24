export interface IFeedbackItem {
  _id: string;
  rating: number;
  comment: string;
  email: string;
  status: string[];
  createdAt: string;
  updatedAt: string;
}

export interface FeedbackResponse {
  success: boolean;
  feedback: IFeedbackItem[];
  metadata: {
    totalCount: number;
  }
}

export interface IAddFeedback {
  rating: number;
  comment: string;
  email: string;
}

export interface FeedbackRes {
  _id: string;
  rating: number;
  comment: string;
  email: string;
  status: string[];
  createdAt: string;
  updatedAt: string;
}

export interface IAddFeedbackResponse {
  status: string;
  message: string;
  data: FeedbackRes;
}

export interface IFeedbackDeleteRes {
  success?: boolean;
  message?: string;
}
