import { DeleteForever, Edit } from "@mui/icons-material";
import {
  Box,
  Card,
  CardActionArea,
  CardActions,
  CardContent,
  Grid,
  IconButton,
  Typography,
} from "@mui/material";
import type { ProductResponseDTO } from "@/types";

type Props = {
  product: ProductResponseDTO;
  onEdit: () => void;
  onDelete: () => void;
};

export const ProductCard = ({ product, onEdit, onDelete }: Props) => {
  return (
    <Card elevation={4} className="card-product">
      <CardActionArea>
        <CardContent>
          <Typography variant="h6" gutterBottom justifySelf="center">
            {product.name}
          </Typography>

          <img src={product.image} alt={product.name} />

          <Typography variant="body2">
            <strong>Precio: $ </strong>
            {product.price}
          </Typography>

          <Typography variant="body2">
            <strong>Categoria: $ </strong>
            {product.category}
          </Typography>

          <Typography variant="body2">
            <strong>Descripción: </strong>
            {product.description.length > 30
              ? product.description.slice(0, 30) + "..."
              : product.description}
          </Typography>
        </CardContent>
      </CardActionArea>

      <CardActions>
        <Grid
          display="flex"
          justifyContent="center"
          justifyItems="center"
          width="100%"
          gap={1}
        >
          <Box>
            <IconButton title="Eliminar" onClick={onDelete} color="error">
              <DeleteForever />
            </IconButton>
          </Box>

          <Box>
            <IconButton onClick={onEdit} title="Editar" color="primary">
              <Edit />
            </IconButton>
          </Box>
        </Grid>
      </CardActions>
    </Card>
  );
};
