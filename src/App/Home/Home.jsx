import { Bubble } from "../Tools/Bubble/Bubble";
import { Layout } from "../Layout/Layout";
import hello from "./hello.webp";
import "./Home.scss";

function Home() {
    return (
        <Layout>
            <header id="home">
                <div className="welcome">
                    <Bubble src={ hello } />
                </div>
                <aside>
                    <h1>¡Hello, I'm <strong>JDavid Ram</strong></h1>
                    <p>Environmental engineer in <strong>Colombia</strong></p>
                </aside>
            </header>
        </Layout>
    );
}

export { Home };