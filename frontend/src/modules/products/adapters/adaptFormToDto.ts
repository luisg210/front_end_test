import type { ProductCreateDTO, ProductUpdateDTO } from "@/types"
import type { ProductFormData } from "../validation"

export const adaptFormToDto = (product: ProductFormData, id?: string): ProductUpdateDTO | ProductCreateDTO => {
    return {
        ...(id ? { id } : {}),
        name: product.name,
        price: product.price,
        description: product.description,
        category: product.category,
        image: product.image
    }
}
