import { z } from "zod";

export const productSchema = z.object({
    name: z.string().min(3, "El nombre debe tener al menos 3 caracteres"),
    price: z.number().min(1, "El precio debe ser mayor a 0"),
    description: z.string().min(10, "La descripción debe tener al menos 10 caracteres"),
    category: z.string().min(3, "La categoría debe tener al menos 3 caracteres"),
    image: z.string()
});

export type ProductFormData = z.infer<typeof productSchema>;
