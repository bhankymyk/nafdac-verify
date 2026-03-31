export interface NafdacProduct {
  registrationNumber: string;
  productName: string;
  manufacturer: string;
  expiryDate: string; // ISO string or DD-MM-YYYY
  approvalDate: string;
  category: string;
  status: 'verified' | 'failed' | 'pending';
  errorCode?: string;
  errorMessage?: string;
}
