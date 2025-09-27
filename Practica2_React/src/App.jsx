import './css/index.css'
import Header from './components/Header'
import Entry from './components/Entry'
import PlacesData from './resources/PlacesData'

export default function App() {
  const placesElements = PlacesData.map((place) => {
    return (
      <Entry 
        key={place.id} 
        place={place}
      />
    )
  })
  return (
    <>
      <Header />
      {placesElements}
    </>
  )
}
