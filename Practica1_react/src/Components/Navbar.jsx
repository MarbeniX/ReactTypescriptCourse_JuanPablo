import logo from '../Images/react-logo.png';

export default function Navbar() {
    return (
        <nav className='nav-nav'>
            <h1 className='h1_navbar'>React Facts</h1>
            <img src={logo} alt="react logo" className = "react_logo"/>
        </nav>
    )
}