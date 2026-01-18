export interface ProductResponseDTO {
    id: string;
    name: string;
    price: number;
    description: string;
    category: string;
    image: string;
}

export interface ProductCreateDTO {
    name: string;
    price: number;
    description: string;
    category: string;
}

export interface ProductUpdateDTO {
    id: string;
    name: string;
    price: number;
    description: string;
    category: string;
    image: string;
}

export interface ProductState {
    products: ProductResponseDTO[];
    loading: boolean;
    error: string | null;
}

