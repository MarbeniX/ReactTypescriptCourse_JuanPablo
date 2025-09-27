import styles from './App.module.css';
import Alert from './Components/Alert/Alert';
import Form from './Components/Form/Form';
import Loading from './Components/Loading/Loading';
import WeatherDetail from './Components/WeatherDetail/WeatherDetail';
import useWeather from './Hooks/useWeather';

export default function App() {
  const { weather, loading, notFound, fetchWeather, hasWeatherData } = useWeather();

  return (
    <>
      <h1 className={styles.title}>App</h1>
      <div className={styles.container}>
        <Form  
          fetchWeather={fetchWeather}
        />
        
        {loading && <Loading />}

        {hasWeatherData &&
          <WeatherDetail
            weather={weather}
          />
        }

        {notFound && <Alert>City not found</Alert>}
      </div>
    </>
  )
}
