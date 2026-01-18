import type { ProductCreateDTO, ProductUpdateDTO } from "@/types";

const ENDPOINT = 'products';

export const getProducts = async () => {
    const response = await fetch(`${ENDPOINT}`);
    return response.json();
};

export const getProductById = async (id: string) => {
    const response = await fetch(`${ENDPOINT}/${id}`);
    return response.json();
};

export const searchProducts = async (search: string) => {
    const response = await fetch(`${ENDPOINT}?search=${search}`);
    return response.json();
};

export const createProduct = async (product: ProductCreateDTO) => {
    const response = await fetch(`${ENDPOINT}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(product),
    });
    return response.json();
};

export const updateProduct = async (id: string, product: ProductUpdateDTO) => {
    const response = await fetch(`${ENDPOINT}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(product),
    });
    return response.json();
};

export const deleteProduct = async (id: string) => {
    const response = await fetch(`${ENDPOINT}/${id}`, {
        method: 'DELETE',
    });
    return response.json();
};


