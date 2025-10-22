import React from "react";
import HeroSlider from "../Components/HeroSlider/HeroSlider";
import Services from "../Components/Services/Services";

const Home = () => {
  return (
    <div>
      <section>
        <HeroSlider></HeroSlider>
      </section>
      <section>
        <Services></Services>
      </section>
    </div>
  );
};

export default Home;
