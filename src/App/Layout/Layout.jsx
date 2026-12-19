import { FaInstagram, FaYoutube, FaLinkedin, FaGithub, FaSquareThreads, FaBars } from "react-icons/fa6";
import { Colibri } from '@mteherandev/colombia-icons-react';
import "./Layout.scss";
import { Link } from "react-router-dom";

function Logo({ className }) {
    return (
        <div className={ "logo " + className }>
            <Colibri />
            <h1>Minería<br /><strong>Circular</strong></h1>
        </div>
    );
}

function Navigator() {
    const links = [
        {to: "/", text: "Home"},
        {to: "/", text: "About"},
        {to: "/", text: "Projects"},
        {to: "/", text: "Contact"}
    ];
    return (
        <nav>
            <Logo className="light" />
            <button className="btn-solid theme-primary" type="button" data-bs-toggle="menu" aria-expanded="false">
                <FaBars />
            </button>
            <div className="menu">
                { links.map((link, id) => (
                    <Link key={ id } className="menu-item" to={ link.to }>{ link.text }</Link>
                )) }
            </div>
            <ul>
                { links.map((link, id) => (
                    <li key={ id }>
                        <Link to={ link.to }>{ link.text }</Link>
                    </li>
                )) }
            </ul>
        </nav>
    );
}

function Footer() {
    return (
        <footer>
            <div className="bye">
                <aside className="footer-content">
                    <Logo className="dark" />
                </aside>
                <div className="social">
                    <h4>Social media</h4>
                    <ul>
                        <li>
                            <a href="https://www.instagram.com/jdavid.ram/" target="_blank" rel="noopener noreferrer">
                                <FaInstagram />
                            </a>
                        </li>
                        <li>
                            <a href="https://www.youtube.com/@jdavidram" target="_blank" rel="noopener noreferrer">
                                <FaYoutube />
                            </a>
                        </li>
                        <li>
                            <a href="https://www.linkedin.com/in/david-ramirez-rodriguez/" target="_blank" rel="noopener noreferrer">
                                <FaLinkedin />
                            </a>
                        </li>
                        <li>
                            <a href="https://github.com/jdavidram" target="_blank" rel="noopener noreferrer">
                                <FaGithub />
                            </a>
                        </li>
                        <li>
                            <a href="https://www.threads.com/@jdavid.ram" target="_blank" rel="noopener noreferrer">
                                <FaSquareThreads />
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="copyright">
                <p>&copy; { new Date().getFullYear() } Minería Circular - Todos los derechos reservados.</p>
                <ul>
                    <li>Cumplimiento normativo</li>
                    <li>Sostenibilidad</li>
                    <li>Economía circular</li>
                </ul>
            </div>
        </footer>
    );
}

function Layout({ children }) {
    return (
        <>
        <Navigator />
        { children }
        <Footer />
        </>
    );
}

export { Layout };