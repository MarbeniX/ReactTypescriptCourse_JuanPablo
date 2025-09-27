import { StateCreator } from "zustand";
import { FavoritesSliceType } from "./favoritesSlice";

type Notification = {
    text: string
    error: boolean
    show: boolean
}

export type NotificaionSliceType = {
    notificaction: Notification
    showNotification: (payload: Pick<Notification, 'text' | 'error'>) => void
    closeNotification: () => void
}

export const createNotificationSlice : StateCreator<NotificaionSliceType & FavoritesSliceType, [], [], NotificaionSliceType> = (set, get) => ({
    notificaction: {
        text: '',
        error: false,
        show: false
    },
    showNotification:(payload) => {
        set({
            notificaction: {
                text: payload.text,
                error: payload.error,
                show: true
            }
        })
        setTimeout(()=> {
            get().closeNotification()
        }, 1500)
    },
    closeNotification:() => {
        set({
            notificaction: {
                text: '',
                error: false,
                show: false
            }
        })
    }
})