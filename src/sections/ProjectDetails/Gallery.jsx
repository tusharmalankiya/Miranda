import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import styles from "./Gallery.module.css";

import gallery1 from "./../../assets/images/project-details/gallery1.png";
import gallery2 from "./../../assets/images/project-details/gallery2.png";
import gallery3 from "./../../assets/images/project-details/gallery3.png";
import FadeInOnScroll from "../../FadeInOnScroll";

const Gallery = () => {
  const images = [gallery1, gallery2, gallery3];

  return (
    <FadeInOnScroll>

    <section className="container">
      <Swiper
        slidesPerView="auto"        // auto width per slide
        centeredSlides={true}       // center the active slide
        // loop={true} 
        initialSlide={1}                 // infinite loop
        spaceBetween={10}           // space between slides
        className={styles.customSwiper}
      >
        {images.map((img, index) => (
          <SwiperSlide key={index} className={styles.swiperSlide}>
            <img src={img} alt={`img-${index}`} className={styles.slideImage} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
        </FadeInOnScroll>
  );
};

export default Gallery;
