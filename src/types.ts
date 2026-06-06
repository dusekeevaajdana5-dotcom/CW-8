export interface Product {
    title: string;
    price: number;
    description: string;
    posterUrl: string;
    type: string;
}
export interface ProductsWithId extends Product {
    id: string;
}
export interface ProductList {
 [id: string]: Product;
}

export type ProductType = 'All' | 'Fruits' | 'Vegetables' | 'Dairy Products'| 'Meat'| 'Bakery';