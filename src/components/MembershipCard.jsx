import React from "react";

const MembershipCard = ({ title, text, img }) => {
  return (
    <div className="flex-1">
      <img className="rounded-xl" src={img} />
      <h4 className="text-left text-lg font-semibold mt-5 mb-3">{title}</h4>
      <p className="text-left text-text text-lg ">{text}</p>
    </div>
  );
};

export default MembershipCard;
