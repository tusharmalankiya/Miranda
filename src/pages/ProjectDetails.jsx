import GetInTouchSection from "../components/layout/GetInTouchSection";
import WorkSection from "../sections/Home/WorkSection";
import Details from "../sections/ProjectDetails/Details";
import Gallery from "../sections/ProjectDetails/Gallery";
import PDAwards from "../sections/ProjectDetails/PDAwards";


const ProjectDetails = () => {
    return (<>
        <Details />
        {/* <Gallery /> */}
        <Gallery />
        <PDAwards />
        <WorkSection />
        <GetInTouchSection />
    </>)
}

export default ProjectDetails;