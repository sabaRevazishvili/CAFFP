import React from "react";
import ImageTextSection from "../../layers/ImageTextSection";
import aboutImage from "../../assets/images/caffp_img_7.jpg";
import organizationImg1 from "../../assets/images/caffp_img_12.png";
import GallerySection from "../../layers/GallerySection";

const About = () => {
  return (
    <main className="pt-11">
      <ImageTextSection
        title="Caucasian Association for Food Protection"
        description="We are a non-governmental organization dedicated to ensuring food safety through collaboration among business and individual members committed to food protection."
        image={aboutImage}
        button={"join us"}
      />
      <ImageTextSection
        title="About Our Organization"
        description="Our mission is to promote food safety standards and practices, fostering a community of members dedicated to protecting food quality and public health."
        image={organizationImg1}
        reversed
      />
      <GallerySection />
    </main>
  );
};

export default About;
