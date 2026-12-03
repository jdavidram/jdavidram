import { Instagram, YouTube, Github, Threads, LinkedIn, RightArrow } from "../Tools/Icons";
import { ReactComponent as Logo } from "../logo.svg";
import { Link } from 'react-router-dom';
import "./Layout.scss";

const showNav = () => {
    let universe = document.getElementById("universe");
    let arrow = document.getElementById("arrow");
    if (universe.style.left !== "calc(-50px + 100vw)") {
        universe.style.left = "calc(-50px + 100vw)";
        arrow.style.transform = "rotate(-180deg)";
    } else {
        universe.style.left = "0px";
        arrow.style.transform = "rotate(0deg)";
    }
};

function Header({ menu }) {
    return (
        <nav>
            <div id="button">
                <button onClick={ () => showNav() }>
                    <RightArrow id="arrow" />
                </button>
                <ul>
                    { menu.map((opt, id) => (
                        <li key={ id }>
                            <Link to={ opt.link }>{ opt.txt }</Link>
                        </li>
                    )) }
                </ul>
                <span className="corner">
                    <span className="top right"></span>
                </span>
            </div>
            <div id="logo">
                <span className="corner">
                    <span className="top left"></span>
                </span>
                <Link to="/">
                    <span>
                        <Logo />
                        <h1>jdavid.ram</h1>
                    </span>
                </Link>
            </div>
        </nav>
    );
}

function Footer() {
    return (
        <footer>
            <span className="corner">
                <span className="bottom left"></span>
            </span>
            <ul>
                <li>
                    <a href="https://www.instagram.com/jdavid.ram/" target="_blank" rel="noopener noreferrer">
                        <Instagram />
                    </a>
                </li>
                <li>
                    <a href="https://www.youtube.com/@jdavidram" target="_blank" rel="noopener noreferrer">
                        <YouTube />
                    </a>
                </li>
                <li>
                    <a href="https://www.linkedin.com/in/david-ramirez-rodriguez/" target="_blank" rel="noopener noreferrer">
                        <LinkedIn />
                    </a>
                </li>
                <li>
                    <a href="https://github.com/jdavidram" target="_blank" rel="noopener noreferrer">
                        <Github />
                    </a>
                </li>
                <li>
                    <a href="https://www.threads.com/@jdavid.ram" target="_blank" rel="noopener noreferrer">
                        <Threads />
                    </a>
                </li>
            </ul>
        </footer>
    );
}

function Layout({ children }) {
    const menu = [
        {link: "/", txt: "Home"},
        {link: "/", txt: "About"},
        {link: "/", txt: "Projects"},
        {link: "/", txt: "Contacts"}
    ];
    return (
        <>
        <ul className="navAside">
            { menu.map((opt, id) => (
                <li key={ id } onClick={ () => showNav() }>
                    <Link to={ opt.link }>{ opt.txt }</Link>
                </li>
            )) }
        </ul>
        <div id="universe">
            <Header menu={ menu } />
            <main>
                { children }
            </main>
            <Footer />
        </div>
        </>
    );
}

export { Layout };