export default function Header() {
    return(
        <header className="inicio-header">
            <img src={JobJoinLogo} alt="JobJoin logo" className="JobJoin-logo"/>
            <button onClick={Buscar} className="inicio-login-button inicio-header-button">Buscar</button>
            <button onClick={Unirse} className="inicio-signup-button inicio-header-button">Unirse</button>
        </header>
    )
}