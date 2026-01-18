import { MainTitle, useAppSnackbar } from "@/shared";
import { useProduct } from "../hooks/useProduct";
import { useEffect, useState } from "react";
import type { ProductResponseDTO } from "@/types";
import { Box, IconButton } from "@mui/material";
import { AddOutlined } from "@mui/icons-material";
import { ProductList } from "./ProductList";
import { ProductForm } from "./ProductForm";
import { ProductSearch } from "./ProductSearch";

export const ProductsView = () => {
  const { SnackbarComponent, showSnackbar } = useAppSnackbar();
  const {
    products,
    error,
    loading,
    getProducts,
    requestDelete,
    ConfirmDialog,
    searchProducts,
  } = useProduct({
    showSnackbar,
  });
  const [openForm, setOpenForm] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<
    ProductResponseDTO | undefined
  >(undefined);

  const handleOpenForm = () => {
    setOpenForm(true);
  };

  const handleCloseForm = () => {
    setSelectedProduct(undefined);
    setOpenForm(false);
  };

  const handleSuccess = () => {
    handleCloseForm();
    getProducts();
    setSelectedProduct(undefined);
  };

  const onEditProduct = (product: ProductResponseDTO) => {
    setSelectedProduct(product);
    handleOpenForm();
  };

  useEffect(() => {
    if (error) {
      showSnackbar(error, "error");
    }
  }, [error, showSnackbar]);

  return (
    <>
      <Box paddingTop={1} paddingBottom={2}>
        <Box
          display="flex"
          justifyContent="space-between"
          alignContent="center"
          paddingX={4}
        >
          <MainTitle title="Mis Productos" />

          <IconButton
            size="large"
            title="Agregar nota"
            onClick={handleOpenForm}
          >
            <AddOutlined
              titleAccess="Agregar Producto"
              sx={{ color: ["var(--accent)"] }}
            />
          </IconButton>
        </Box>

        <ProductSearch onSearch={searchProducts} />

        <ProductList
          loading={loading}
          products={products}
          onEdit={onEditProduct}
          onDelete={requestDelete}
        />
      </Box>

      <ProductForm
        open={openForm}
        product={selectedProduct}
        handleCloseForm={handleCloseForm}
        showSnackbar={showSnackbar}
        handleSuccess={handleSuccess}
      />

      {ConfirmDialog}
      {SnackbarComponent}
    </>
  );
};
