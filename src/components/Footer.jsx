import { Link } from 'react-router-dom';

function Footer() {
    return (
        <footer>
            <div className="footer-content">
                <div>
                    <p>&copy; 2026 Єгор. Усі права захищено.</p>
                    <p><Link to="/" className="footer-link">Повернутися на головну</Link></p>
                </div>
                <ul>
                    <li><strong>Email:</strong> <a href="mailto:yehorhoina@gmail.com">yehorhoina@gmail.com</a></li>
                    <li><strong>GitHub:</strong> <a href="https://github.com/yehor">github.com/yehor</a></li>
                </ul>
            </div>
        </footer>
    );
}
export default Footer;