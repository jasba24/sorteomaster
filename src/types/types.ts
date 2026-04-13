
export interface UserData {
  firstName: string;
  lastName?: string;
  idNumber: string;
  email: string;
  phone: string;
  role?: 'customer' | 'admin'
}

export interface RegisterFormData extends UserData {
  password: string
}

export interface PurchaseRecord {
  id: string;
  numbers: string[];
  userData: UserData;
  totalAmount: number;
  timestamp: Date;
  transactionId: string;
}

export interface SorteoState {
  selectedQuantity: number;
  userData: UserData | null;
  status: 'selecting' | 'auth' | 'checkout' | 'processing' | 'success';
  purchaseRecord: PurchaseRecord | null;
}

