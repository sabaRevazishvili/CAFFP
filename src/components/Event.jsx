import React from "react";

const Event = ({ imgs, title, text, button }) => {
  return (
    <>
      <div className="flex flex-row gap-3 justify-center items w-full mb-7">
        {imgs.map((img, index) => (
          <img
            className="flex-grow min-w-0 aspect-6/4 object-cover object-center rounded-2xl"
            key={index}
            src={img}
          />
        ))}
      </div>
      <div className="flex flex-row items-center justify-between mb-15">
        <div className="flex flex-col items-start justify-center">
          <h4 className="text-3xl font-semibold">{title}</h4>
          <p className="text-text">{text}</p>
        </div>
        <button className="button px-20">{button}</button>
      </div>
    </>
  );
};

export default Event;
