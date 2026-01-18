import { useAppDispatch, useAppSelector } from "@/store";
import { useCallback, useEffect } from "react";
import { useDeleteWithConfirm } from "@/hooks/useDeleteWithConfirmProps";
import { deleteProductThunk, getProductsThunk, searchProductsThunk } from "../productThunk";

type Props = {
    showSnackbar: (msg: string, sev: any) => void;
}

export const useProduct = ({showSnackbar}: Props) => {
    const successDeleteProduct = () => {
        getProducts();
    };

    const dispatch = useAppDispatch();
    const { products, loading, error } = useAppSelector(state => state.product);
    const { requestDelete, ConfirmDialog } = useDeleteWithConfirm({
        entityName: 'Producto',
        deleteThunk: deleteProductThunk,
        onDeleted: successDeleteProduct,
        showSnackbar,
    });

    const getProducts = useCallback(() => {
        dispatch(getProductsThunk());
    }, [dispatch]);

    const searchProducts = useCallback((search: string) => {
        dispatch(searchProductsThunk(search));
    }, [dispatch]);

    useEffect(() => {
        getProducts();

    }, [getProducts]);

    return {
        products,
        loading,
        error,
        requestDelete,
        ConfirmDialog,
        getProducts,
        searchProducts,
    };
}
