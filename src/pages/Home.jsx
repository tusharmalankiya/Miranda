import Title from "../sections/Home/Title";
import AwardsSection from "../sections/Home/AwardsSection";
import ReviewsSection from "../sections/Home/ReviewsSection";
import WorkSection from "../sections/Home/WorkSection";
import AboutTitle from "../sections/Home/AboutTitle";
import About from "../sections/Home/About";
import GetInTouchSection from "../components/layout/GetInTouchSection";

const Home = () => {
    return (<>
        <Title />
        <AboutTitle />
        <About />
        <AwardsSection />
        <ReviewsSection />
        <WorkSection />
        <GetInTouchSection />
    </>)
}

export default Home;