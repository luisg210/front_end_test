import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosInstance } from "@/service";
import type { ProductCreateDTO, ProductUpdateDTO } from "@/types";

export const getProductsThunk = createAsyncThunk('products/getProducts', async (_, thunkAPI) => {
    try {
        const response = await axiosInstance.get('/products');
        return response.data;

    } catch (error: any) {
        const fallbackMessage = error.response?.data?.message || 'Error inesperado';
        return thunkAPI.rejectWithValue(fallbackMessage);
    }
});

export const searchProductsThunk = createAsyncThunk('products/searchProducts', async (search: string, thunkAPI) => {
    try {
        const response = await axiosInstance.get(`/products?search=${search}`);
        return response.data;

    } catch (error: any) {
        const fallbackMessage = error.response?.data?.message || 'Error inesperado';
        return thunkAPI.rejectWithValue(fallbackMessage);
    }
});

export const getProductByIdThunk = createAsyncThunk('products/getProductById', async (id: string, thunkAPI) => {
    try {
        const response = await axiosInstance.get(`/products/${id}`);
        return response.data;

    } catch (error: any) {
        const fallbackMessage = error.response?.data?.message || 'Error inesperado';
        return thunkAPI.rejectWithValue(fallbackMessage);
    }
});

export const createProductThunk = createAsyncThunk('products/createProduct', async (product: ProductCreateDTO, {rejectWithValue}) => {
    try {
        const response = await axiosInstance.post('/products', product);
        return response.data;

    } catch (error: any) {
        const fallbackMessage = error.response?.data?.message || 'Error inesperado';
        return rejectWithValue(fallbackMessage);
    }
});

export const updateProductThunk = createAsyncThunk('products/updateProduct', async (product: ProductUpdateDTO, {rejectWithValue}) => {
    try {
        const response = await axiosInstance.put(`/products/${product.id}`, product);
        return response.data;

    } catch (error: any) {
        const fallbackMessage = error.response?.data?.message || 'Error inesperado';
        return rejectWithValue(fallbackMessage);
    }
});

export const deleteProductThunk = createAsyncThunk('products/deleteProduct', async (id: string, {rejectWithValue}) => {
    try {
        const response = await axiosInstance.delete(`/products/${id}`);
        return response.data;

    } catch (error: any) {
        const fallbackMessage = error.response?.data?.message || 'Error inesperado';
        return rejectWithValue(fallbackMessage);
    }
});

