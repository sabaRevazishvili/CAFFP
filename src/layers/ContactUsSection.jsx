import React from "react";
import Form from "../components/Form";

const ContactUsSection = () => {
  return (
    <section className="h-full flex flex-row items-start justify-center px-30">
      <div className="flex-1 p-7 mr-20 flex flex-col items-start justify-between gap-4">
        <h4 className="text-5xl font-semibold text-left">
          Contact Us for <br /> Membership
        </h4>
        <p className="text-text text-left">
          Reach out to us for inquiries about membership, events, and food
          protection initiatives. We value your engagement and support in our
          mission.
        </p>
        <p className="font-semibold">Connect</p>
        <p className="text-text">1234567890</p>
        <p className="font-semibold">Join</p>
        <p className="text-text"> info@caucasianfoodprotection.org</p>
      </div>
      <div className="flex-1">
        <Form contact />
      </div>
    </section>
  );
};

export default ContactUsSection;
