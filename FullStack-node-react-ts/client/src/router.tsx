import { createBrowserRouter } from "react-router-dom";
import Layout from "./layouts/Layout";
import Products, { loader as productsLoader, action as updateAvailaiblityAction } from "./pages/Products";
import NewProduct, { action as newProductAction } from "./pages/NewProduct";
import EditProduct, {loader as EditProductLoader, action as editProductAction} from "./pages/EditProduct";
import {action as deleteProductAction} from "./components/ProductDetails";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                index: true,
                element: <Products />,
                loader: productsLoader,
                action: updateAvailaiblityAction
            },
            {
                path: 'products/new',
                element: <NewProduct />,
                action: newProductAction
            },
            {
                path: 'products/:id/edit',
                element: <EditProduct />,
                loader: EditProductLoader,
                action: editProductAction
            },
            {
                path: ' ',
                action: deleteProductAction
            }
        ]
    }
])