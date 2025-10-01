
import { useEffect, useState } from "react";
import { ProductContext } from "./ProductContext";
import Swal from "sweetalert2";

export const ProductProvider = ({ children }) => {

    const [products, setProducts] = useState([])

    const fetchProducts = async () => {

        try {

            const resp = await fetch('https://fakestoreapi.com/products')
            const data = await resp.json()

            setProducts(data)

        } catch (error) {
            Swal.fire(
                {
                    icon: 'error',
                    title: 'Oops...',
                    text: 'Something went wrong!',
                }
            )

            console.log(error)
        }
    }

    useEffect(() => {
        fetchProducts()
    }, [])

    return (
        <ProductContext.Provider value={{products}}>
            {children}
        </ProductContext.Provider>
    )
}