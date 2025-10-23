import React from "react";
import HeroSlider from "../Components/HeroSlider/HeroSlider";
import Services from "../Components/Services/Services";
import WinterCareTips from "../Components/WinterCareTips/WinterCareTips";
import ExpertVets from "../Components/ExpertVets/ExpertVets";

const Home = () => {
  return (
    <div>
      <section>
        <HeroSlider></HeroSlider>
      </section>
      <section>
        <Services></Services>
      </section>
      <section>
        <WinterCareTips></WinterCareTips>
      </section>
      <section>
        <ExpertVets></ExpertVets>
      </section>
    </div>
  );
};

export default Home;
