export type StitchingType = 'unstitched' | 'stitched';

export type Size = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'Custom Measurements';

export type Category = 
  | 'All' 
  | 'Lawn 2 Piece' 
  | 'Lawn 3 Piece' 
  | 'Embroidered Kurta' 
  | 'Printed Trouser Sets' 
  | 'Festive Edit'
  | 'Luxury Chiffon';

export interface Product {
  id: string;
  name: string;
  code: string;
  category: Category;
  collection: string;
  pricePKR: number;
  originalPricePKR?: number;
  isNew?: boolean;
  isBestseller?: boolean;
  isPreOrder?: boolean;
  inStock: boolean;
  rating: number;
  reviewCount: number;
  primaryImage: string;
  secondaryImage: string;
  description: string;
  fabricDetails: {
    shirt: string;
    trouser: string;
    dupatta?: string;
    embroidery: string;
  };
  color: string;
  colorHex: string;
  availableSizes: Size[];
  stitchingOptions: {
    unstitchedAvailable: boolean;
    stitchedAvailable: boolean;
    stitchingPricePKR: number;
  };
  careInstructions: string[];
}

export interface CartItem {
  id: string; // unique item instance id (productId + size + stitching)
  productId: string;
  product: Product;
  selectedSize: Size;
  stitchingType: StitchingType;
  customMeasurements?: {
    bust: string;
    waist: string;
    hips: string;
    kurtaLength: string;
    trouserLength: string;
    specialNotes?: string;
  };
  quantity: number;
  unitPricePKR: number;
}

export interface Review {
  id: string;
  customerName: string;
  location: string;
  rating: number;
  date: string;
  verifiedPurchase: boolean;
  comment: string;
  productName: string;
  productImage: string;
}

export type Currency = 'PKR' | 'USD' | 'GBP' | 'AED' | 'SAR';

export interface CurrencyRate {
  code: Currency;
  symbol: string;
  rateToPKR: number; // e.g. 1 USD = 278 PKR => multiplier 1/278
}

export interface CheckoutFormData {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  paymentMethod: 'cod' | 'card' | 'jazzcash' | 'easypaisa';
  notes?: string;
}
