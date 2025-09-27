import React from 'react'
import ReactLogo from '../images/ReactLogo.png'
import '../Css/index.css'

export default function Navbar(){
    return(
        <header>
            <nav>
                <img src={ReactLogo} alt="ReactLogo"/>
                <span>ReactFacts</span>
            </nav>
        </header>
    )
}