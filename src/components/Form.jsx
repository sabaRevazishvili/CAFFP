import React from "react";

const Form = ({ contact }) => {
  return (
    <form
      className={`bg-white p-7 flex flex-col items-start justify-center rounded-4xl ${
        contact ? "w-full" : "w-2/5"
      }`}
      onSubmit={(e) => {
        e.preventDefault();
      }}
    >
      <label htmlFor="firstName" className="text-lg">
        Enter your first name
      </label>
      <input
        type="text"
        id="firstName"
        name="firstName"
        placeholder="Your first name here"
        className="input"
        autoComplete="false"
      />
      <label htmlFor="email" className="text-lg">
        Enter your email address*
      </label>
      <input
        type="email"
        id="email"
        name="email"
        placeholder="Your email adress here"
        className="input"
        autoComplete="false"
      />
      <label htmlFor="message" className="text-lg">
        Enter your message*
      </label>
      <input
        type="text"
        id="message"
        name="message"
        rows={4}
        placeholder="Your message here"
        className="input"
        autoComplete="false"
      />
      <button type="submit" className={`button ${contact? "self-start" : "self-center"}self-center`}>
        Submit your membeship request
      </button>
    </form>
  );
};

export default Form;
