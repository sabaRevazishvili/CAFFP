import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";

const FeedbackCard = ({ text, name, city, img }) => {
  return (
    <div className="bg-[#EFF2F9] px-12 py-10 flex-1 flex flex-col items-start justify-between gap-5">
      <div className="flex gap-1 text-yellow-400">
        {[...Array(5)].map((_, index) => (
          <FontAwesomeIcon icon={faStar} key={index} />
        ))}
      </div>

      <p className="text-left text-text">{text}</p>
      <div className="flex flex-row items-center justify-center gap-3">
        <img src={img} className="rounded-full w-15" />
        <div className="flex flex-col items-start justify-between">
          <h5 className="font-semibold">{name}</h5>
          <h5 className="text-text">{city}</h5>
        </div>
      </div>
    </div>
  );
};

export default FeedbackCard;
