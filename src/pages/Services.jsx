import styles from "./Services.module.css";
import GetInTouchSection from "../components/layout/GetInTouchSection";
import AwardsSection from "../sections/Home/AwardsSection";
import WorkSection from "../sections/Home/WorkSection";
import ServicesSection from "../sections/Services/ServicesSection";
import ServiceTitle from "../sections/Services/ServiceTitle";
import { useRef } from "react";
import { useFadeInAnimation } from "../hooks/useFadeInAnimation";

const Services = () => {
    const container = useRef(null);
    useFadeInAnimation(container);

    return (<main ref={container}>
        <ServiceTitle />
        <ServicesSection />
        <div className={styles.awardsSectionContainer}>
            <AwardsSection />
        </div>
        <WorkSection />
        <GetInTouchSection />
    </main>)
}

export default Services;