import { useRef } from "react";
import GetInTouchSection from "../components/layout/GetInTouchSection";
import WorkSection from "../sections/Home/WorkSection";
import Details from "../sections/ProjectDetails/Details";
import Gallery from "../sections/ProjectDetails/Gallery";
import PDAwards from "../sections/ProjectDetails/PDAwards";
import { useFadeInAnimation } from "../hooks/useFadeInAnimation";


const ProjectDetails = () => {
    const container = useRef(null);
    useFadeInAnimation(container);

    return (<main ref={container}>
        <Details />
        <Gallery />
        <PDAwards />
        <WorkSection />
        <GetInTouchSection />
    </main>)
}

export default ProjectDetails;