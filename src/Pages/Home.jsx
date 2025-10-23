import React from "react";
import HeroSlider from "../Components/HeroSlider/HeroSlider";
import Services from "../Components/Services/Services";
import WinterCareTips from "../Components/WinterCareTips/WinterCareTips";
import ExpertVets from "../Components/ExpertVets/ExpertVets";
import Review from "../Components/Review/Review";

const Home = () => {
  return (
    <div className="bg-[#fdfaf8]">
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
      <section>
        <Review></Review>
      </section>
    </div>
  );
};

export default Home;
