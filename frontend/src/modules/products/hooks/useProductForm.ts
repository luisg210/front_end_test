import { useAppDispatch } from "@/store";
import type { ProductCreateDTO, ProductUpdateDTO } from "@/types";
import { createProductThunk, updateProductThunk } from "../productThunk";
import type { ProductFormData } from "../validation";
import { adaptFormToDto } from "../adapters/adaptFormToDto";

type Props = {
    showSnackbar: (msg: string, sev: any) => void;
    handleSuccess?: () => void;
    reset?: () => void;
}

export const useProductForm = ({showSnackbar, handleSuccess, reset}: Props) => {
    const dispatch = useAppDispatch();  

    const onSubmit = async (formData: ProductFormData, product: ProductUpdateDTO) => {
        const payload: ProductCreateDTO | ProductUpdateDTO = adaptFormToDto(formData, product?.id);
        const thunk = product?.id ? updateProductThunk(payload as ProductUpdateDTO) : createProductThunk(payload);

        const result = await dispatch(thunk);

        if (result.type.includes('fulfilled')) {
            showSnackbar(result.payload?.message as string, 'success');
            handleSuccess?.();
            reset?.();

        } else {
            showSnackbar(result.payload as string, 'error');
        }
    };

    return {
        onSubmit
    }
}
