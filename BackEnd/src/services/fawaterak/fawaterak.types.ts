
export interface RefundParams {
  refundId: string | number; 
  amount: number;
  reason: string;
  comment?: string;
};