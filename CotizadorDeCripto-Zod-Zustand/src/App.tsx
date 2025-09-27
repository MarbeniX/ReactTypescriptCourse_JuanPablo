import { useEffect, useMemo } from "react";
import CriptoSearchFor from "./Components/CriptoSearchFor";
import { useCryptoStore } from "./Store";
import CryptoPriceDisplay from "./Components/CryptoPriceDisplay";
import Spiner from "./Components/Spiner";

export default function App() {
  const fetchCryptos= useCryptoStore((state) => state.fetchCryptos)
  const result = useCryptoStore((state) => state.result)
  const loading = useCryptoStore((state) => state.loading)
  const hasResult = useMemo(() => 
    result && Object.keys(result).length > 0 && 
    Object.values(result).every(value => value !== '' && value !== null && value !== undefined),
    [result]
);
  useEffect(() => {
    fetchCryptos()
  })

    return (
      <div className="container">
        <h1 className="app-title">
          Cotizador de <span>Criptomonedas</span>
        </h1>

        <div className="content">
          <CriptoSearchFor />

          {loading ? <Spiner /> : hasResult && <CryptoPriceDisplay />}
        </div>
      </div>
    )
}
