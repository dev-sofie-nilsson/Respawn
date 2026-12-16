export interface NewProduct {
    name: string;
    description: string;
    imageURL: string;
    collection_id: number;
    sku: string;
    price: number;
    publish_date: string;
}

export type Product = {
    id: number;
    name: string;
    slug: string;
    price: number;
    image: string;
    sku: string;
}

export type ProductDetail = {
    id: number;
    name: string;
    slug: string;
    description: string;
    imageURL: string;
    collection_id: number;
    collection_name: string;
    sku: string;
    price: number;
    publish_date: string;
}