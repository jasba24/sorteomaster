export interface UserData {
  firstName: string
  lastName?: string
  idNumber: string | null
  email: string
  phone: string | null
  role?: "customer" | "admin"
}

export interface UserProfile extends UserData {
  uid: string
  createdAt: unknown
  updatedAt: unknown
}

export interface SorteoState {
  selectedQuantity: number
  userData: UserData | UserProfile | null
  status:
    | "profile"
    | "selecting"
    | "auth"
    | "checkout"
    | "processing"
    | "success"
    | "complete-profile"
  purchaseRecord: PurchaseRecord | null
}

export interface RegisterFormData extends UserData {
  password: string
}

export interface PurchaseRecord {
  id: string
  numbers: string[]
  userData: UserData
  totalAmount: number
  timestamp: Date
  transactionId: string
}
