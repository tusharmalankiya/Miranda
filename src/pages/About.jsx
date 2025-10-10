import GetInTouchSection from "../components/layout/GetInTouchSection";
import FadeInOnScroll from "../FadeInOnScroll";
import AboutMe from "../sections/About/AboutMe";
import Awards from "../sections/About/Awards";
import Clients from "../sections/About/Clients";
import Experience from "../sections/About/Experience";

const About = () => {
    return (<>
    <FadeInOnScroll>

        <AboutMe />
    </FadeInOnScroll>

        <Awards />
        <Experience />
        <Clients />
        <GetInTouchSection />
    </>)
}

export default About;