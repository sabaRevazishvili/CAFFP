import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";

const PricingCard = ({ title, price, features }) => {
  return (
    <div className="border-1 border-number flex flex-col items-start p-5 rounded-xl bg-white">
      <h3 className="font-big text-2xl font-bold text-number">{title}</h3>
      <p>{price}</p>
      <button className="button w-full">არჩევა</button>
      <div className=" border border-black my-10 w-full"></div>
      <ul className="flex flex-col items-start">
        {features.map((features, index) => (
          <li className="items-start flex gap-2 " key={index}>
            <FontAwesomeIcon icon={faCheck} className="text-green-500 mt-1" />
            <p className="text-left">{features}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PricingCard;
