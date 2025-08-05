import React from "react";
import { membership } from "../constants/membership";
import MembershipCard from "../components/MembershipCard";

const MembershipSection = () => {
  return (
    <section className="pt-20 px-35 bg-background">
      <h1 className="text-6xl font-semibold">Join Our Membership</h1>
      <p className="text-text  my-5">
        Become a member to support food protection and connect with other
        <br />
        passionate individuals and businesses.
      </p>
      <div className="flex flex-row gap-5">
        {membership.map((item, index) => (
          <MembershipCard
            key={index}
            text={item.text}
            title={item.title}
            img={item.img}
          />
        ))}
      </div>
    </section>
  );
};

export default MembershipSection;
