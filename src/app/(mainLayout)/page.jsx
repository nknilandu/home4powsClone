import Image from "next/image";
import React from "react";
import Container from "../components/shared/Container";
import Newsletter from "../components/shared/home/Newsletter";
import Testimonials from "../components/shared/home/Testimonials";

const HomePage = () => {
  return (
    <div className="">
      <div>HomePage</div>
      <Newsletter></Newsletter>
      <Testimonials></Testimonials>
    </div>
  );
};

export default HomePage;
