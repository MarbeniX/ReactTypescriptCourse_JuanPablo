import { create } from "zustand"
import { devtools } from "zustand/middleware"
import { CryptoCurrencies, Pair, Result } from "./Types"
import { fetchCurrentCryptoPrice, getCryptos } from "./Services/CryptoService"

type CryptoStore = {
    cryptocurrencies: CryptoCurrencies
    result: Result
    loading: boolean
    fetchCryptos: () => Promise<void>
    fetchData: (pair: Pair) => Promise<void>
}

export const useCryptoStore = create<CryptoStore>()(devtools((set) => ({
    cryptocurrencies: [],
    result: {} as Result,
    loading: false,
    fetchCryptos: async () => {
        const cryptocurrencies = await getCryptos()
        set({
            cryptocurrencies: cryptocurrencies
        })
    },
    fetchData: async(pair) => {
        set({
            loading: true
        })
        const result = await fetchCurrentCryptoPrice(pair)
        set({
            result: result,
            loading: false
        })
    }
})))