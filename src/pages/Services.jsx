import styles from "./Services.module.css";
import GetInTouchSection from "../components/layout/GetInTouchSection";
import AwardsSection from "../sections/Home/AwardsSection";
import WorkSection from "../sections/Home/WorkSection";
import ServicesSection from "../sections/Services/ServicesSection";
import ServiceTitle from "../sections/Services/ServiceTitle";

const Services = () => {
    return (<>
        <ServiceTitle />
        <ServicesSection />
        <div className={styles.awardsSectionContainer}>
            <AwardsSection />
        </div>
        <WorkSection />
        <GetInTouchSection />
    </>)
}

export default Services;