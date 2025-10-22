import React from "react";
import HeroSlider from "../Components/HeroSlider/HeroSlider";
import Services from "../Components/Services/Services";
import WinterCareTips from "../Components/WinterCareTips/WinterCareTips";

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
    </div>
  );
};

export default Home;
