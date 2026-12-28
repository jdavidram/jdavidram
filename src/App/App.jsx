import { FaInstagram, FaYoutube, FaLinkedin, FaGithub, FaSquareThreads, FaReact, FaChartPie, FaLeaf } from "react-icons/fa6";
import { ReactComponent as Logo } from './logo.svg';
import hello from './hello.webp';
import './App.scss';
import { useState } from "react";

function App() {
  const [career, setCareer] = useState("Environmental Engineer");
  return (
    <main className={ career.split(" ")[0].toLowerCase() }>
      <nav>
        <span>
          <Logo />
          <h1>jdavid.ram</h1>
        </span>
      </nav>
      <header>
        <figure>
          <img src={ hello } alt="hello" />
        </figure>
        <aside>
          <h2>Hi, I'm <strong>JDavid Ram</strong></h2>
          <ul>
            <li>
              <FaReact onClick={ () => (
                setCareer("Frontend Developer")
              ) } />
            </li>
            <li>
              <FaChartPie onClick={ () => (
                setCareer("Data Analyst")
              ) } />
            </li>
            <li>
              <FaLeaf onClick={ () => (
                setCareer("Environmental Engineer")
              ) } />
            </li>
          </ul>
          <h1>{ career }</h1>
          <h3>Based in Medellín, Colombia</h3>
        </aside>
      </header>
      <footer>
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
      </footer>
    </main>
  );
}

export default App;
