export interface Brand {
  id: string;
  name: string;
  logo: string;
}

export interface Product {
  id: string;
  name: string;
  image: string;
  price: number;
}

export interface Creator {
  id: string;
  name: string;
  avatar: string;
}

export interface ShopPost {
  id: string;
  image: string;
  brand: Brand;
  product: Product;
  creator?: Creator;
  likes?: number;
}
