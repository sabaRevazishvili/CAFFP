import React from "react";
import Form from "../components/Form";

const FormSection = () => {
  return (
    <section className="bg-fix flex flex-col items-center justify-center ">
      <div className="w-full h-full flex flex-col justify-center items-center gap-6 bg-[rgba(0,0,0,0.4)]">
        <h2 className="text-white text-5xl font-semibold">
          Membership Contact
        </h2>
        <p className="text-white text-lg">
          Connect with us for membership inquiries and
          <br /> support.
        </p>
        <Form />
      </div>
    </section>
  );
};

export default FormSection;
