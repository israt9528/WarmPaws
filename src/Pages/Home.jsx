import React from "react";
import HeroSlider from "../Components/HeroSlider/HeroSlider";
import Services from "../Components/Services/Services";
import ExpertVets from "../Components/ExpertVets/ExpertVets";
import Review from "../Components/Review/Review";
import NewsLetter from "../Components/NewsLetter/NewsLetter";

const Home = () => {
  return (
    <div className="">
      <section>
        <HeroSlider></HeroSlider>
      </section>
      <section>
        <Review></Review>
      </section>
      <section>
        <ExpertVets></ExpertVets>
      </section>
      <section>
        <Services></Services>
      </section>
      <section>
        <NewsLetter></NewsLetter>
      </section>
    </div>
  );
};

export default Home;
