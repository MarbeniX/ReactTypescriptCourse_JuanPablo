import '../css/index.css';
import Marker from '../images/marker.png';

export default function Entry(props) {
    // Accede a las propiedades desde props.place
    const { img, country, googleMapsLink, title, dates, text } = props.place;

    return (
        <article className='journal-entry'>
            <div className='main-image-container'>
                <img 
                    src={img.src} 
                    alt={img.alt} 
                    className='main-image'
                />
            </div>
            <div className='info-container'>
                <img 
                    src={Marker} 
                    alt="Marker icon" 
                    className='marker-icon'
                />
                <span>{country}</span>
                <a href={googleMapsLink}>View on Google Maps</a>
                <h2>{title}</h2>
                <p>{dates}</p>
                <p>{text}</p>
            </div>
        </article>
    );
}
