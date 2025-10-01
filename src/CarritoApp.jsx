import { Navigate, Route, Routes } from "react-router-dom"
import { NavBarComponent } from "./components/NavBarComponent"
import { ProductsPage } from "./pages/ProductsPage"
import { CartPage } from "./pages/CartPage"
import { ProductProvider } from "./context/ProductProvider"
import { CardProvider } from "./context/CardProvider"

export const CarritoApp = () => {
    return (
        <ProductProvider>
            <CardProvider>
                <NavBarComponent />
                <div className="container">
                    <Routes>
                        <Route path="/" element={<ProductsPage />} />
                        <Route path="/cart" element={<CartPage />} />
                        <Route path="/*" element={<Navigate to='/' />} />
                    </Routes>
                </div>
            </CardProvider>
        </ProductProvider>
    )
}