import Image from "next/image";
import React from "react";
import Container from "../components/shared/Container";
import Newsletter from "../components/home/Newsletter";
import Testimonials from "../components/home/Testimonials";
import Banner from "../components/home/Banner";
import FeaturedPets from "../components/home/FeaturedPets";
import JoinCommunity from "../components/home/JoinCommunity";
import UpcomingEvent from "../components/home/UpcomingEvent";

const HomePage = () => {
  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
      {/* <div>HomePage</div> */}
      <Banner></Banner>
      <FeaturedPets></FeaturedPets>
      <Newsletter></Newsletter>
      <Testimonials></Testimonials>
      <UpcomingEvent></UpcomingEvent>
      <JoinCommunity></JoinCommunity>
    </div>
  );
};

export default HomePage;
