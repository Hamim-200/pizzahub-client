export interface VendorSummary {
  id: string;
  name: string;
  image: string | null;
  businessName: string | null;
  isPremium: boolean;
}

export type MenuStatus = "pending" | "approved" | "rejected" | "inactive";

export interface MenuItem {
  _id: string;
  vendorId: string;
  itemName: string;
  category: string;
  description: string;
  price: number;
  location: string;
  images: string[];
  status: MenuStatus;
  createdAt: string;
  updatedAt: string;
  vendor: VendorSummary | null;
}

export interface CategoryCount {
  name: string;
  count: number;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}