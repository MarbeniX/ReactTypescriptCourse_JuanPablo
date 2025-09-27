import Main from "./Main";
import NavBar from "./Navbar";
import NavBar2 from "./NavBar2";
import Header from "./Header";
import "../css/App.css";
import logo from "../Images/react-logo.png";

export default function App() {
    return (
        <div className="div-app">
            <NavBar />
            <Main />
            <img src={logo} alt="react-logo" className="app-logo"/>
        </div>
    );
}