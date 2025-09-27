import { useCryptoStore } from "../Store"

export default function CryptoPriceDisplay() {
    const result = useCryptoStore((state) => state.result)

    return (
        <div className="result-container">
            <h2>Cotización</h2>
            <div className="result">
                <img src={`https://cryptocompare.com/${result.IMAGEURL}`} alt="Imagen CryptoMoneda" />
                <div>
                    <p>El precio es de: <span>{result.CHANGEPCT24HOUR}</span></p>
                    <p>Precio más alto del día: <span>{result.HIGHDAY}</span></p>
                    <p>Precio más bajo del día: <span>{result.LOWDAY}</span></p>
                    <p>Variación de las últimas 24 horas: <span>{result.CHANGEPCT24HOUR}</span></p>
                    <p>Última actualización: <span>{result.LASTUPDATE}</span></p>
                    <p>Valor: <span>{result.PRICE}</span></p>
                </div>
            </div>
        </div>
    )
}
