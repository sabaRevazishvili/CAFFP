import React from "react";
import Header from "../../layers/Header";
import StatsSection from "../../layers/StatsSection";
import PlansSection from "../../layers/PlansSection";

const Main = () => {
  return (
    <main className="pt-10">
      <Header />
      <StatsSection />
      <PlansSection />
    </main>
  );
};

export default Main;
