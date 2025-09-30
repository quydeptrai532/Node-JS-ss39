import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit"

export type Product = {
    id: number;
    name: string;
    price: number;
    description: string;
    imageUrl: string;
    isNew?: boolean;
};

type ProductState = {
    products: Product[];
};

const initialState: ProductState = {
    products: [],
};

const productSlice = createSlice({
    name: "product",
    initialState,
    reducers: {
        addProduct: (state, action: PayloadAction<Product>) => {
            state.products.push(action.payload);
        },
        deleteProduct: (state, action: PayloadAction<number>) => {
            state.products = state.products.filter((p) => p.id !== action.payload);
        },
    },
});

export const { addProduct, deleteProduct } = productSlice.actions;
export default productSlice.reducer;
