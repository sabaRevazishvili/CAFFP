import React from "react";

const ImageTextSection = ({ title, description, image, button, reversed }) => {
  return (
    <section
      className={`h-auto py-10 px-35 grid 
        ${
          reversed
            ? "grid-cols-[1fr_0.6fr] gap-0"
            : "grid-cols-[0.5fr_1fr] gap-20"
        } items-start 
        ${
          reversed
            ? "[&>div:first-child]:order-2 [&>div:last-child]:order-1"
            : ""
        }
        `}
    >
      <div
        className={`h-full flex flex-col items-start justify-center gap-10
          ${reversed? "mr-30" : ""} `}
      >
        <h3 className="text-5xl text-left font-semibold">{title}</h3>
        <p className="text-left text-text">{description}</p>
        {button && <button className="button w-full">{button}</button>}
      </div>
      <div
        className={`h-full flex items-center           
          ${reversed ? "justify-start" : "justify-end"}
        `}
      >
        <img className="h-8/10 rounded-xl" src={image} />
      </div>
    </section>
  );
};

export default ImageTextSection;
