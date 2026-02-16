import Image from "next/image";
import React from "react";
import Container from "../components/shared/Container";
import Newsletter from "../components/shared/home/Newsletter";
import Testimonials from "../components/shared/home/Testimonials";
import Banner from "../components/shared/home/Banner";

const HomePage = () => {
  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
      {/* <div>HomePage</div> */}
      <Banner></Banner>
      <Testimonials></Testimonials>
      <Newsletter></Newsletter>
    </div>
  );
};

export default HomePage;
