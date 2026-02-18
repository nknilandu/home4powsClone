import Image from "next/image";
import React from "react";
import Container from "../components/shared/Container";
import Newsletter from "../components/home/Newsletter";
import Testimonials from "../components/home/Testimonials";
import Banner from "../components/home/Banner";
import FeaturedPets from "../components/home/FeaturedPets";
import WhyAdopPets from "../components/shared/home/WhyAdopPets";
import Category from "../components/shared/home/Category";
import Vaccination from "../components/shared/home/Vaccination";
import PetsFood from "../components/shared/home/PetsFood";
import PetsImpact from "../components/shared/home/PetsImpact";
import CarePets from "../components/shared/home/CarePets";
import JoinCommunity from "../components/home/JoinCommunity";
import UpcomingEvent from "../components/home/UpcomingEvent";

const HomePage = () => {
  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
      {/* <div>HomePage</div> */}
      <Banner></Banner>
      <FeaturedPets></FeaturedPets>
      <WhyAdopPets></WhyAdopPets>
      <CarePets></CarePets>
      <Category></Category>
      <Testimonials></Testimonials>
      <Vaccination></Vaccination>

      <PetsImpact></PetsImpact>
      <PetsFood></PetsFood>

      {/* <Newsletter></Newsletter> */}
      <UpcomingEvent></UpcomingEvent>
      <JoinCommunity></JoinCommunity>
    </div>
  );
};

export default HomePage;
