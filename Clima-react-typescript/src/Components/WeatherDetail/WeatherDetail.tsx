import { formatTemperature } from "../../Helpers"
import { Weather } from "../../Hooks/useWeather"
import styles from "./WeatherDetail.module.css"

type WeatherDetailProps = {
    weather: Weather
}

export default function WeatherDetail({weather} : WeatherDetailProps) {
    return (
        <div className={styles.container}>
            <h1>Clima de: {weather.name}</h1>
            <p className={styles.current}>Temperatura: {formatTemperature(weather.main.temp)}&deg;C</p>
            <div className={styles.temperatures}>
                <p>Temperatura máxima: <span>{formatTemperature(weather.main.temp_max)}&deg;C</span></p>
                <p>Temperatura mínima: <span>{formatTemperature(weather.main.temp_min)}&deg;C</span></p>
            </div>
        </div>
    )
}
