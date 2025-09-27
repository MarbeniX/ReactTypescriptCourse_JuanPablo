import '../css/index.css'
import GlobeLogo from '../images/globe.png'
export default function Header() {
    return(
        <header>
            <img src={GlobeLogo} alt="GlobeLogo" />
            <h1>Hi there header</h1>
        </header>
    )
}