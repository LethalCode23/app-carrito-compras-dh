import { useReducer } from "react";
import { CardContext } from "./CardContext";

export const CardProvider = ({ children }) => {

    const initialState = [];

    const cartReducer = (state, action) => {
        switch (action.type) {
            case '[CART] Add Product':
                // Logic to add product to cart
                return [...state, action.payload];

            case '[CART] Remove Product':
                // Logic to remove product from cart
                return state.filter(product => product.id !== action.payload);

            case '[CART] Increment Quantity':

                return state.map(product => {

                    const cant = product.quantity + 1
                    if (product.id === action.payload) return { ...product, quantity: cant }
                    return product;
                })

            case '[CART] Decrement Quantity':

                return state.map(product => {

                    const cant = product.quantity - 1
                    if (product.id === action.payload && product.quantity > 1) return { ...item, quantity: cant }
                    return product;
                })

            default:
                return state;
        }
    }

    const [shoppingList, dispatch] = useReducer(cartReducer, initialState)

    const addProduct = (product) => {
        product.quantity = 1;
        const action = {
            type: '[CART] Add Product',
            payload: product
        }

        dispatch(action)
    }

    const removeProduct = (product) => {
        const action = {
            type: '[CART] Remove Product',
            payload: product
        }
        dispatch(action)
    }

    const incrementQuantity = (product) => {
        const action = {
            type: '[CART] Increment Quantity',
            payload: product
        }
        dispatch(action)
    }

    const decrementQuantity = (product) => {
        const action = {
            type: '[CART] Decrement Quantity',
            payload: product
        }
        dispatch(action)
    }

    return (
        <CardContext.Provider value={{ shoppingList, addProduct, removeProduct, incrementQuantity, decrementQuantity }}>
            {children}
        </CardContext.Provider>
    )
}