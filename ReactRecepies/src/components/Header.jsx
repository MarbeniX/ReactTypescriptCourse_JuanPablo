import ChefIcon from '../images/ChefIcon.png';
import '../css/Header.css';

export default function Header(){
    return(
        <header>
            <img src={ChefIcon} alt="ChefIcon" />
            <h1>Chef Claude</h1>
        </header>
    )
}