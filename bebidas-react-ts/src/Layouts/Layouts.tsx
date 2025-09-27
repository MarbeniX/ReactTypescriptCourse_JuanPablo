import { Outlet } from "react-router-dom"
import Header from "../Components/Header"
import Modal from "../Components/Modal"
import { useEffect } from "react"
import { useAppStore } from "../Stores/useappStore"
import Notification from "../Components/Notification"

export default function Layouts() {

    const loadFromStorage = useAppStore((state) => state.loadFromStorage)

    useEffect(() => {
        loadFromStorage()
    }, [])

    return (
        <>
            <Header/>
            <main className="container mx-auto py-16">
                <Outlet/>
            </main>

            <Modal/>
            <Notification/>
        </>
    )
}
