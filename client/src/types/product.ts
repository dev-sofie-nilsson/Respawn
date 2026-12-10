export interface NewProduct {
    productName: string;
    description: string;
    imageURL: string;
    collection: string;
    sku: string;
    price: number;
    publishDate: string;
}

export type Product = {
    id: number;
    name: string;
    slug: string;
    price: number;
    image: string;
}