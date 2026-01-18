import type { ProductState } from "@/types";
import { createProductThunk, deleteProductThunk, getProductByIdThunk, getProductsThunk, searchProductsThunk, updateProductThunk } from "./productThunk";
import { createSlice } from "@reduxjs/toolkit";

const initialState: ProductState = {
    products: [],
    loading: false,
    error: null
};  

export const productSlice = createSlice({
    name: 'product',
    initialState,
    reducers: {
        clearState(state) {
            state.products = [];
            state.loading = false;
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder.addCase(getProductsThunk.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(getProductsThunk.fulfilled, (state, action) => {
            state.loading = false;
            state.products = action.payload;
        });
        builder.addCase(getProductsThunk.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        });
        //ById
        builder.addCase(getProductByIdThunk.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(getProductByIdThunk.fulfilled, (state, action) => {
            state.loading = false;
            state.products = action.payload;
        });
        builder.addCase(getProductByIdThunk.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        });
        //search
        builder.addCase(searchProductsThunk.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(searchProductsThunk.fulfilled, (state, action) => {
            state.loading = false;
            state.products = action.payload;
        });
        builder.addCase(searchProductsThunk.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        });
        //created
        builder.addCase(createProductThunk.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(createProductThunk.fulfilled, (state, action) => {
            state.loading = false;
            state.products = action.payload;
        });
        builder.addCase(createProductThunk.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        });
        //updated
        builder.addCase(updateProductThunk.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(updateProductThunk.fulfilled, (state, action) => {
            state.loading = false;
            state.products = action.payload;
        });
        builder.addCase(updateProductThunk.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        });
        //deleted
        builder.addCase(deleteProductThunk.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(deleteProductThunk.fulfilled, (state, action) => {
            state.loading = false;
            state.products = action.payload;
        });
        builder.addCase(deleteProductThunk.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        });
    }
});

export const { clearState } = productSlice.actions;
export default productSlice.reducer;
