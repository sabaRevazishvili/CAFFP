import React from "react";
import statsImg from "../assets/images/caffp_img_6.jpg";
import { stats } from "../constants/stats";
import StatsCard from "../components/StatsCard";

const StatsSection = () => {
  return (
    <section className="py-10 px-35 grid grid-cols-2 items-start gap-11">
      <div className="flex flex-col gap-4 justify-center items-start">
        <h2 className="text-4xl text-left font-big text-text">
          დავიცვათ სურსათის უვნებლობა ერთად - CAFFP.ORG
        </h2>
        <p className="text-left font-big text-text">
          კავკასიის სასურსათო უსაფრთხოების ასოციაცია არის არასამთავრობო
          ორგანიზაცია, რომელიც აერთიანებს წარმატებულ სხვადასხვა ბიზნესს,სფეროს
          სპეციალისტებსა და დაინტერესებულ პირებს სურსათის უვნებლობის და
          უსაფრთხოების უმაღლესი სტანდარტების დასაცავად
        </p>
        <div className="flex flex-row gap-10">
          {stats.map((el, index) => (
            <StatsCard number={el.number} title={el.title} key={index} />
          ))}
        </div>
      </div>
      <img className="rounded-lg" src={statsImg} />
    </section>
  );
};

export default StatsSection;
