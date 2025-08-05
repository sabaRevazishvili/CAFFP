import React from "react";
import { feedbacks } from "../constants/feedbacks";
import FeedbackCard from "../components/FeedbackCard";

const FeedbackSection = () => {
  return (
    <section className="mx-40 my-20">
      <h4 className="text-5xl font-semibold">Member Feedback</h4>
      <p className="text-text my-7">
        Join our community and share your experiences with <br /> food
        protection.
      </p>
      <div className="flex flex-row gap-3">
        {feedbacks.map((feedback, index) => (
          <FeedbackCard
            key={index}
            text={feedback.text}
            name={feedback.name}
            city={feedback.city}
            img={feedback.img}
          />
        ))}
      </div>
    </section>
  );
};

export default FeedbackSection;
