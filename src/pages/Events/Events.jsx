import React from "react";
import ImageTextSection from "../../layers/ImageTextSection";
import event_1 from "../../assets/images/caffp_img_8.jpg";
import event_2 from "../../assets/images/caffp_img_9.jpg";
import EventsSection from "../../layers/EventsSection";
import ContactUsSection from "../../layers/ContactUsSection";

const Events = () => {
  return (
    <main className="pt-10">
      <ImageTextSection
        title="Food Safety Summit"
        description="Join us for the Food Safety Summit, where industry leaders and members gather to discuss the latest trends and innovations in food protection. Network, learn, and collaborate to enhance food safety standards across the board. Don't miss this opportunity!"
        image={event_1}
        button={"Register"}
        reversed
      />
      <ImageTextSection
        title="Annual Conference"
        description="Attend our Annual Conference to explore critical topics in food protection. Engage with experts, participate in workshops, and gain insights into best practices. This event is essential for all members dedicated to improving food safety and protection measures."
        image={event_2}
        button={"Join"}
        reversed
      />
      <EventsSection />
      <ContactUsSection />
    </main>
  );
};

export default Events;
