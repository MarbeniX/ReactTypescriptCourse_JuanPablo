import Joke from '../components/Joke'
import jokesData from '../sources/jokesData'

export default function App() {
  const jokeElements = jokesData.map((joke) => {
    return <Joke setup={joke.setup} punchline={joke.punchline}/>
  })
  return (
    <>
      {jokeElements}
    </>
  )
}
