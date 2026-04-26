import { NavLink } from 'react-router-dom';

function Header({ toggleTheme }) {
    return (
        <header className="header-container">
            <div className="profile-section">
                <img src="https://i.pinimg.com/avif/736x/f3/71/e5/f371e52ab7512d6e3368fe6b99a82bfb.avf" alt="Портрет Єгора" className="avatar" />
                <div className="header-text">
                    <p className="subtitle">ПОРТФОЛІО СТУДЕНТА</p>
                    <h1>ЄГОР</h1>
                    <p>
                        СТУДЕНТ 2-ГО КУРСУ КПІ. МАЙБУТНІЙ БІОМЕДИЧНИЙ ІНЖЕНЕР.<br />
                        ЗНАЄ ПРОГРАМУВАННЯ, ВІД ЧОГО І СТРАЖДАЄ. ПЕРЕЖИВ БЛЕКАУТИ З ВТРАТАМИ КОДУ.<br />
                        ХАРАКТЕР СПОКІЙНИЙ. НЕ ОДРУЖЕНИЙ.
                    </p>
                </div>
            </div>
            <nav className="main-nav">
                <ul>
                    <li><NavLink to="/">ГОЛОВНА</NavLink></li>
                    <li><NavLink to="/contacts">КОНТАКТИ</NavLink></li>
                    <li>
                        <button onClick={toggleTheme} className="badge" style={{ cursor: "pointer", border: "none" }}>
                            Змінити тему
                        </button>
                    </li>
                </ul>
            </nav>
        </header>
    );
}
export default Header;