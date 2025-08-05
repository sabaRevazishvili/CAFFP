import React from "react";

const StatsCard = ({ number, title }) => {
  return (
    <div>
      <p className="text-number text-left text-5xl font-big">
        {number}
        <span className="text-10xl">+</span>
      </p>
      <h3 className="text-text font-big text-left">{title}</h3>
    </div>
  );
};

export default StatsCard;
