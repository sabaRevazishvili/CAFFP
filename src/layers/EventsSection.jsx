import React from "react";
import Event from "../components/Event";
import eventImg1 from "../assets/images/caffp_img_25.jpg";
import eventImg2 from "../assets/images/caffp_img_26.jpg";
import eventImg3 from "../assets/images/caffp_img_27.jpg";
import eventImg4 from "../assets/images/caffp_img_28.jpg";

const EventsSection = () => {
  return (
    <section className="px-65 w-full">
      <h2 className="text-5xl font-semibold">Food Safety</h2>
      <p className="text-text pt-3 pb-12 text-lg">
        Promoting safe food practices through collaboration and <br />
        education.
      </p>
      <Event
        title="Member Engagement"
        text="Join us to enhance food safety and protection initiatives."
        button="Join"
        imgs={[eventImg1, eventImg2]}
      />
      <Event
        title="Community Support"
        text="Together we can improve food safety standards and practices."
        button="Learn"
        imgs={[eventImg3, eventImg4]}
      />
    </section>
  );
};

export default EventsSection;
