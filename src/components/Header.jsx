import { useState } from 'react';
import { NavLink } from 'react-router-dom';

function Header({ toggleTheme }) {
    // Реактивна змінна для стану меню (відкрито/закрито)
    const [menuOpen, setMenuOpen] = useState(false);

    // Функція для закриття меню при кліку на посилання
    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="header-container">
            <div className="profile-section">
                <img src="https://i.pinimg.com/avif/736x/f3/71/e5/f371e52ab7512d6e3368fe6b99a82bfb.avf" alt="Портрет Єгора" className="avatar" />
                <div className="header-text">
                    <p className="subtitle">ПОРТФОЛІО СТУДЕНТА</p>
                    {/* Використовуємо адаптивну типографіку в CSS */}
                    <h1>ЄГОР</h1>
                    <p>
                        СТУДЕНТ 2-ГО КУРСУ КПІ. МАЙБУТНІЙ БІОМЕДИЧНИЙ ІНЖЕНЕР.<br />
                        ЗНАЄ ПРОГРАМУВАННЯ, ВІД ЧОГО І СТРАЖДАЄ. ПЕРЕЖИВ БЛЕКАУТИ З ВТРАТАМИ КОДУ.<br />
                        ХАРАКТЕР СПОКІЙНИЙ. НЕ ОДРУЖЕНИЙ.
                    </p>
                </div>
            </div>

            <nav className="main-nav">
                {/* Кнопка-бургер з'явиться тільки на мобільних */}
                <button 
                    className="burger" 
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Меню навігації"
                >
                    {menuOpen ? '✖' : '☰'}
                </button>
                
                {/* Динамічно додаємо клас open, якщо стан true */}
                <ul className={menuOpen ? "open" : ""}>
                    <li><NavLink to="/" onClick={closeMenu}>ГОЛОВНА</NavLink></li>
                    <li><NavLink to="/contacts" onClick={closeMenu}>КОНТАКТИ</NavLink></li>
                    <li>
                        <button onClick={() => { toggleTheme(); closeMenu(); }} className="badge" style={{ cursor: "pointer", border: "none" }}>
                            Змінити тему
                        </button>
                    </li>
                </ul>
            </nav>
        </header>
    );
}
export default Header;