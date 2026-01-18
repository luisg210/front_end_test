import type { ProductUpdateDTO } from "@/types"
import type { ProductFormData } from "../validation"

export const adaptDtoToForm = (dto: ProductUpdateDTO): ProductFormData => {
    return {
        name: dto.name,
        price: dto.price,
        description: dto.description,
        category: dto.category,
        image: dto.image
    }
}
