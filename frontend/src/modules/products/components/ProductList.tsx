import type { ProductResponseDTO } from "@/types";
import { ProductCard } from "./ProductCard";
import { Grid, Grow } from "@mui/material";
import ErrorMessage from "@/shared/ui/ErrorMessage";
import { Loading } from "@/shared";

type Props = {
  loading: boolean;
  products: ProductResponseDTO[] | null;
  onEdit: (product: ProductResponseDTO) => void;
  onDelete: (id: string) => void;
};

export const ProductList = ({ loading, products, onEdit, onDelete }: Props) => {
  if (loading) return <Loading />;

  return (
    <>
      {!Array.isArray(products) ||
        (products.length === 0 && (
          <ErrorMessage message="No se encontraron productos" />
        ))}

      {Array.isArray(products) && products && (
        <Grow in timeout={1000}>
          <Grid
            container
            spacing={2}
            display="flex"
            justifyContent="center"
            alignContent="center"
            marginTop={5}
          >
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onEdit={() => onEdit(product)}
                onDelete={() => onDelete(product.id)}
              />
            ))}
          </Grid>
        </Grow>
      )}
    </>
  );
};
