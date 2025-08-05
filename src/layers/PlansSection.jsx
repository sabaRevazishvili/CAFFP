import React from "react";
import { plans } from "../constants/pricingPlans";
import PricingCard from "../components/PricingCard";

const PlansSection = () => {
  return (
    <section className="px-30 bg-background">
      <h3 className="text-5xl py-10 font-semibold">Food Protection Services</h3>
      <div className="grid grid-cols-4 gap-4">
        {plans.map((plan, index) => (
          <PricingCard
            key={index}
            title={plan.title}
            price={plan.price}
            features={plan.features}
          />
        ))}
      </div>
    </section>
  );
};

export default PlansSection;
