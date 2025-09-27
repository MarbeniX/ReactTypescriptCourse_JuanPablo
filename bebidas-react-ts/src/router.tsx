import { BrowserRouter, Routes, Route } from "react-router-dom"
import { lazy, Suspense } from "react"
import IndexPage from "./Pages/IndexPage"
import Layouts from "./Layouts/Layouts"
const FavortiesPage = lazy(() => import("./Pages/FavoritesPage"))

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<Layouts/>}> 
                    <Route path="/" element={<IndexPage/>} index />
                    <Route path="/favoritos" element={
                        <Suspense fallback={"Cargando..."}>
                            <FavortiesPage/>
                        </Suspense>
                    } />
                </Route>
            </Routes>
        </BrowserRouter>
    ) 
}
