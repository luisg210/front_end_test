import type { ProductResponseDTO, ProductUpdateDTO } from "@/types";
import { adaptDtoToForm } from "../adapters/adaptDtoToForm";
import { defaultValues } from "../adapters/defaultValues";
import { useProductForm } from "../hooks/useProductForm";
import { useEffect } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  TextField,
} from "@mui/material";
import type { ProductFormData } from "../validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { productSchema } from "../validation";

type Props = {
  open: boolean;
  product?: ProductResponseDTO;
  handleCloseForm: () => void;
  handleSuccess: () => void;
  showSnackbar: (msg: string, sev: any) => void;
};

export const ProductForm = ({
  open,
  product,
  handleCloseForm,
  handleSuccess,
  showSnackbar,
}: Props) => {
  const isEditing = !!product;

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: isEditing
      ? adaptDtoToForm(product as ProductUpdateDTO)
      : defaultValues(),
  });
  const { onSubmit } = useProductForm({
    showSnackbar,
    handleSuccess,
    reset,
  });

  const onClosedForm = () => {
    reset(defaultValues());
    handleCloseForm();
  };

  useEffect(() => {
    if (open && product?.id) {
      reset(product);
    }
  }, [product, reset, open]);

  return (
    <Dialog open={open} onClose={handleCloseForm}>
      <Box
        component="form"
        sx={{ backgroundColor: ["var(--card)"] }}
        onSubmit={handleSubmit((data: ProductFormData) =>
          onSubmit(data, product as ProductUpdateDTO),
        )}
      >
        <DialogTitle>
          {isEditing ? "Actualizar Producto" : "Nuevo Producto"}
        </DialogTitle>

        <DialogContent sx={{ color: ["var(--text-muted)"] }}>
          <FormControl fullWidth>
            <TextField
              label="Nombre"
              type="text"
              variant="filled"
              {...register("name")}
              error={!!errors.name}
              helperText={errors.name?.message}
              margin="normal"
              color="warning"
            />
          </FormControl>

          <FormControl fullWidth>
            <TextField
              label="Precio"
              type="number"
              variant="filled"
              {...register("price", { valueAsNumber: true })}
              error={!!errors.price}
              helperText={errors.price?.message}
              margin="normal"
              color="warning"
            />
          </FormControl>

          <FormControl fullWidth>
            <TextField
              label="Categoria"
              type="text"
              variant="filled"
              {...register("category")}
              error={!!errors.category}
              helperText={errors.category?.message}
              margin="normal"
              color="warning"
            />
          </FormControl>

          <FormControl fullWidth>
            <TextField
              label="Descripción"
              type="text"
              variant="filled"
              {...register("description")}
              error={!!errors.description}
              helperText={errors.description?.message}
              margin="normal"
              color="warning"
              multiline
              rows={4}
            />
          </FormControl>
        </DialogContent>

        <DialogActions>
          <Button onClick={onClosedForm} sx={{ color: ["var(--error)"] }}>
            Cancelar
          </Button>

          <Button
            type="submit"
            variant="text"
            sx={{ color: ["var(--success)"] }}
            disabled={isSubmitting}
          >
            Guardar
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};
