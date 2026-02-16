import Image from "next/image";
import React from "react";
import logo from "@/app/assets/logo.png";

const Logo = () => {
  return (
    <div className="flex items-center">
      <Image src={logo} alt="Home4Paws logo" width={80} height={80}></Image>
      <span className="text-foreground -ml-3">Home</span>
      <span className="text-accent">4Paws</span>
    </div>
  );
};

export default Logo;
